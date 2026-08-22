#!/usr/bin/env node
/*
 * Goose local readiness smoke — THE-45
 * Local-only. Boots `next start` on a QA port, runs fetch assertions,
 * then always kills the server. No external network calls.
 */

import { spawn } from "node:child_process";
import { once } from "node:events";
import { createConnection } from "node:net";

const PORT = Number(process.env.GOOSE_SMOKE_PORT || 4321);
const HOST = "127.0.0.1";
const BASE = `http://${HOST}:${PORT}`;
const READY_TIMEOUT_MS = 60_000;
const SHUTDOWN_TIMEOUT_MS = 10_000;

const PUBLIC_ROUTES = [
  "/",
  "/receptionniste-ia",
  "/demo",
  "/tarifs",
  "/services",
  "/a-propos",
  "/politique-de-confidentialite",
  "/solutions"
];

const FORBIDDEN_COPY = [
  "Loi 25",
  "patients",
  "patient",
  "ordre professionnel",
  "Clinique",
  "clinique",
  "Medspa",
  "medspa",
  "490",
  "390",
  "590",
  "990",
  "790 $",
  "garantie de revenus",
  "non conforme",
  "violation",
  "certifi"
];

const THE43_PROOF_POINTS = [
  "Commerce Luma",
  "Taux de réponse",
  "91%",
  "RDV confirmés",
  "32"
];

const results = [];
let failures = 0;

function record(name, ok, detail = "") {
  results.push({ name, ok, detail });
  if (!ok) failures += 1;
  const tag = ok ? "PASS" : "FAIL";
  const line = detail ? `${tag} ${name} — ${detail}` : `${tag} ${name}`;
  console.log(line);
}

function expect(name, condition, detail = "") {
  record(name, Boolean(condition), detail);
}

async function probePort(port, host) {
  return await new Promise((resolve) => {
    const socket = createConnection({ port, host }, () => {
      socket.end();
      resolve(true);
    });
    socket.on("error", () => resolve(false));
  });
}

async function waitForReady(deadline) {
  while (Date.now() < deadline) {
    if (await probePort(PORT, HOST)) {
      try {
        const res = await fetch(`${BASE}/`, { method: "GET" });
        if (res.status === 200) return true;
      } catch {
        /* keep waiting */
      }
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

function spawnServer() {
  const child = spawn("npm", ["run", "start", "--", "-p", String(PORT), "-H", HOST], {
    cwd: process.cwd(),
    // Windows can't exec the "npm" shim (npm.cmd) directly without a shell;
    // detached process groups also work differently there (no negative-pid kill).
    detached: process.platform !== "win32",
    shell: process.platform === "win32",
    env: { ...process.env, PORT: String(PORT), NODE_ENV: "production" },
    stdio: ["ignore", "pipe", "pipe"]
  });

  child.stdout.on("data", (chunk) => {
    if (process.env.GOOSE_SMOKE_VERBOSE === "1") process.stdout.write(`[server] ${chunk}`);
  });
  child.stderr.on("data", (chunk) => {
    if (process.env.GOOSE_SMOKE_VERBOSE === "1") process.stderr.write(`[server!] ${chunk}`);
  });

  return child;
}

async function killServer(child) {
  if (!child || child.exitCode !== null) return;
  const isWin = process.platform === "win32";
  try {
    if (isWin) {
      // npm spawns nested next-server children; taskkill /T reaps the tree.
      spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      process.kill(-child.pid, "SIGTERM");
    }
    await Promise.race([
      once(child, "exit"),
      new Promise((r) => setTimeout(r, SHUTDOWN_TIMEOUT_MS))
    ]);
  } catch {
    /* ignore */
  }
  if (!isWin && child.exitCode === null) {
    try {
      process.kill(-child.pid, "SIGKILL");
    } catch {
      /* ignore */
    }
  }
}

async function getText(path, headers = {}) {
  const res = await fetch(`${BASE}${path}`, { headers });
  const body = await res.text();
  return { status: res.status, body, headers: res.headers };
}

async function postJson(path, body, headers = {}) {
  const isString = typeof body === "string";
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: isString ? body : JSON.stringify(body)
  });
  let parsed = null;
  const text = await res.text();
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = { raw: text };
  }
  return { status: res.status, json: parsed, headers: res.headers };
}

async function runChecks() {
  const publicHtml = new Map();

  for (const route of PUBLIC_ROUTES) {
    const { status, body } = await getText(route);
    expect(`GET ${route} -> 200`, status === 200, `status=${status}`);
    publicHtml.set(route, body);
  }

  const appRes = await getText("/app");
  expect("GET /app -> 404 by default", appRes.status === 404, `status=${appRes.status}`);

  const adminRes = await getText("/admin");
  expect("GET /admin -> 404 by default", adminRes.status === 404, `status=${adminRes.status}`);

  const robots = await getText("/robots.txt");
  expect("GET /robots.txt -> 200", robots.status === 200, `status=${robots.status}`);
  expect(
    "/robots.txt Disallow: /app",
    /Disallow:\s*\/app\b/.test(robots.body),
    /Disallow:\s*\/app\b/.test(robots.body) ? "" : "missing Disallow: /app"
  );
  expect(
    "/robots.txt Disallow: /admin",
    /Disallow:\s*\/admin\b/.test(robots.body),
    /Disallow:\s*\/admin\b/.test(robots.body) ? "" : "missing Disallow: /admin"
  );
  expect(
    "/robots.txt Disallow: /api",
    /Disallow:\s*\/api\b/.test(robots.body),
    /Disallow:\s*\/api\b/.test(robots.body) ? "" : "missing Disallow: /api"
  );

  for (const [route, html] of publicHtml.entries()) {
    for (const term of FORBIDDEN_COPY) {
      const found = html.includes(term);
      expect(
        `forbidden copy "${term}" absent from ${route}`,
        !found,
        found ? `found in ${route}` : ""
      );
    }
  }

  const receptionHtml = publicHtml.get("/receptionniste-ia") || "";
  for (const term of THE43_PROOF_POINTS) {
    expect(
      `/receptionniste-ia contains proof point "${term}"`,
      receptionHtml.includes(term),
      receptionHtml.includes(term) ? "" : "not found in HTML"
    );
  }

  const validPayload = {
    prenom: "Test",
    nom: "Smoke",
    courriel: "smoke@example.invalid",
    consent: true,
    secteur: "commerce",
    objectif: "demo",
    message: "Smoke run THE-45"
  };

  const valid = await postJson("/api/lead", validPayload, { "x-forwarded-for": "10.0.0.1" });
  expect("POST /api/lead valid -> 202 manual fallback", valid.status === 202, `status=${valid.status}`);
  expect(
    "POST /api/lead valid -> ok:true + manualFallback",
    valid.json && valid.json.ok === true && valid.json.manualFallback === true,
    `body=${JSON.stringify(valid.json)}`
  );

  const badJson = await postJson("/api/lead", "{not json", { "x-forwarded-for": "10.0.0.2" });
  expect("POST /api/lead invalid JSON -> 400", badJson.status === 400, `status=${badJson.status}`);
  expect(
    "POST /api/lead invalid JSON -> error invalid_json",
    badJson.json && badJson.json.error === "invalid_json",
    `body=${JSON.stringify(badJson.json)}`
  );

  const badEmail = await postJson(
    "/api/lead",
    { ...validPayload, courriel: "not-an-email" },
    { "x-forwarded-for": "10.0.0.3" }
  );
  expect("POST /api/lead invalid email -> 400", badEmail.status === 400, `status=${badEmail.status}`);
  expect(
    "POST /api/lead invalid email -> error invalid_email",
    badEmail.json && badEmail.json.error === "invalid_email",
    `body=${JSON.stringify(badEmail.json)}`
  );

  const noConsent = await postJson(
    "/api/lead",
    { ...validPayload, consent: false },
    { "x-forwarded-for": "10.0.0.4" }
  );
  expect(
    "POST /api/lead missing consent -> 400",
    noConsent.status === 400,
    `status=${noConsent.status}`
  );
  expect(
    "POST /api/lead missing consent -> error missing_consent",
    noConsent.json && noConsent.json.error === "missing_consent",
    `body=${JSON.stringify(noConsent.json)}`
  );

  const honeypot = await postJson(
    "/api/lead",
    { ...validPayload, hp_company: "Acme Bot" },
    { "x-forwarded-for": "10.0.0.5" }
  );
  expect("POST /api/lead honeypot -> 200", honeypot.status === 200, `status=${honeypot.status}`);
  expect(
    "POST /api/lead honeypot -> ok:true",
    honeypot.json && honeypot.json.ok === true,
    `body=${JSON.stringify(honeypot.json)}`
  );

  const rateIp = "10.0.0.99";
  let lastRateRes = null;
  for (let i = 1; i <= 5; i += 1) {
    const r = await postJson("/api/lead", validPayload, { "x-forwarded-for": rateIp });
    if (r.status !== 202) {
      expect(
        `POST /api/lead rate-limit warmup ${i} -> 202`,
        false,
        `status=${r.status} body=${JSON.stringify(r.json)}`
      );
    }
    lastRateRes = r;
  }
  void lastRateRes;
  const sixth = await postJson("/api/lead", validPayload, { "x-forwarded-for": rateIp });
  expect(
    "POST /api/lead 6th from same IP -> 429",
    sixth.status === 429,
    `status=${sixth.status}`
  );
  expect(
    "POST /api/lead 6th -> error rate_limited",
    sixth.json && sixth.json.error === "rate_limited",
    `body=${JSON.stringify(sixth.json)}`
  );
  const retryAfter = sixth.headers.get("retry-after");
  expect(
    "POST /api/lead 6th -> retry-after header present",
    Boolean(retryAfter) && Number(retryAfter) > 0,
    `retry-after=${retryAfter}`
  );
}

async function main() {
  console.log(`Goose local readiness smoke (port ${PORT})`);
  const server = spawnServer();
  const cleanup = async () => {
    await killServer(server);
  };
  process.on("SIGINT", () => {
    cleanup().finally(() => process.exit(130));
  });
  process.on("SIGTERM", () => {
    cleanup().finally(() => process.exit(143));
  });

  try {
    const ready = await waitForReady(Date.now() + READY_TIMEOUT_MS);
    if (!ready) {
      console.error(`Server did not become ready at ${BASE} within ${READY_TIMEOUT_MS}ms`);
      await cleanup();
      process.exit(1);
    }

    await runChecks();
  } catch (err) {
    console.error(`Smoke run errored: ${err?.stack || err?.message || err}`);
    failures += 1;
  } finally {
    await cleanup();
  }

  const passed = results.length - failures;
  console.log(`\nSummary: ${passed}/${results.length} passed, ${failures} failed`);
  process.exit(failures === 0 ? 0 : 1);
}

main();
