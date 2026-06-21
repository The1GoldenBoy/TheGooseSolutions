"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "fallback" | "error";

const initial = {
  prenom: "",
  nom: "",
  courriel: "",
  telephone: "",
  entreprise: "",
  siteweb: "",
  secteur: "",
  objectif: "",
  message: "",
  hp_company: "",
  consent: false
};

export function DemoForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [fallbackEmail, setFallbackEmail] = useState("thegoosesolutions@gmail.com");

  function update<K extends keyof typeof initial>(key: K) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const target = e.target;
      const next =
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value;
      setForm((prev) => ({ ...prev, [key]: next }));
    };
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = (await res.json().catch(() => null)) as {
        manualFallback?: boolean;
        fallbackEmail?: string;
      } | null;
      if (!res.ok) throw new Error("request_failed");
      if (payload?.manualFallback) {
        setFallbackEmail(payload.fallbackEmail || "thegoosesolutions@gmail.com");
        setStatus("fallback");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const mailtoBody = [
    `Prénom: ${form.prenom}`,
    `Nom: ${form.nom}`,
    `Courriel: ${form.courriel}`,
    `Téléphone: ${form.telephone || ""}`,
    `Entreprise: ${form.entreprise || ""}`,
    `Site web: ${form.siteweb || ""}`,
    `Secteur: ${form.secteur || ""}`,
    `Objectif: ${form.objectif || ""}`,
    "",
    form.message || ""
  ].join("\n");
  const fallbackMailto = `mailto:${fallbackEmail}?subject=${encodeURIComponent(
    "Demande de démo Goose"
  )}&body=${encodeURIComponent(mailtoBody)}`;

  if (status === "done") {
    return (
      <div className="form-card form-success">
        <p className="eyebrow">Demande reçue</p>
        <h3>Merci {form.prenom || ""}, on vous revient rapidement.</h3>
        <p>
          On a bien reçu votre demande de démo. Vous recevrez une confirmation par courriel pour
          fixer votre rencontre de 30 minutes.
        </p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className="form-card form-success">
        <p className="eyebrow">Dernière étape</p>
        <h3>Votre demande est prête à envoyer.</h3>
        <p>
          L’envoi automatique n’est pas encore branché sur ce déploiement. Pour éviter de perdre
          votre demande, cliquez ci-dessous pour nous l’envoyer directement par courriel.
        </p>
        <a className="btn btn-primary" href={fallbackMailto}>
          Envoyer ma demande par courriel
        </a>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <label aria-hidden="true" style={{ display: "none" }}>
        <span>Entreprise secondaire</span>
        <input
          tabIndex={-1}
          autoComplete="off"
          value={form.hp_company}
          onChange={update("hp_company")}
        />
      </label>
      <div className="form-grid">
        <label>
          <span className="field-label">Prénom</span>
          <input value={form.prenom} onChange={update("prenom")} placeholder="Prénom" required />
        </label>
        <label>
          <span className="field-label">Nom</span>
          <input value={form.nom} onChange={update("nom")} placeholder="Nom" required />
        </label>
        <label>
          <span className="field-label">Courriel professionnel</span>
          <input
            type="email"
            value={form.courriel}
            onChange={update("courriel")}
            placeholder="vous@entreprise.com"
            required
          />
        </label>
        <label>
          <span className="field-label">Téléphone</span>
          <input
            type="tel"
            value={form.telephone}
            onChange={update("telephone")}
            placeholder="(514) 000-0000"
          />
        </label>
        <label>
          <span className="field-label">Entreprise</span>
          <input
            value={form.entreprise}
            onChange={update("entreprise")}
            placeholder="Nom de l’entreprise"
          />
        </label>
        <label>
          <span className="field-label">Site web</span>
          <input value={form.siteweb} onChange={update("siteweb")} placeholder="https://" />
        </label>
        <label>
          <span className="field-label">Secteur</span>
          <select value={form.secteur} onChange={update("secteur")}>
            <option value="">Choisir un secteur</option>
            <option>Commerce local</option>
            <option>Services à rendez-vous</option>
            <option>Services à domicile</option>
            <option>Immobilier</option>
            <option>Cabinet professionnel</option>
            <option>Autre</option>
          </select>
        </label>
        <label>
          <span className="field-label">Objectif principal</span>
          <select value={form.objectif} onChange={update("objectif")}>
            <option value="">Choisir un objectif</option>
            <option>Ne plus manquer d’appels</option>
            <option>Répondre plus vite aux prospects</option>
            <option>Réserver plus de rendez-vous</option>
            <option>Réactiver d’anciens clients</option>
          </select>
        </label>
        <label className="span-2">
          <span className="field-label">Message</span>
          <textarea
            value={form.message}
            onChange={update("message")}
            placeholder="Décrivez vos suivis, rendez-vous ou outils actuels."
          />
        </label>
        <label className="span-2 consent-row">
          <input type="checkbox" checked={form.consent} onChange={update("consent")} required />
          <span>
            J’accepte d’être contacté par The Goose Solutions au sujet de ma demande.
            <small className="form-note">
              Vos coordonnées servent uniquement à vous recontacter pour la démo. Aucune revente,
              aucun envoi marketing automatisé.
            </small>
          </span>
        </label>
      </div>

      {status === "error" ? (
        <p className="form-error" role="alert">
          Une erreur est survenue. Réessayez ou écrivez-nous directement.
        </p>
      ) : null}

      <button
        className="btn btn-primary"
        type="submit"
        style={{ marginTop: 22 }}
        disabled={status === "sending"}
      >
        {status === "sending" ? "Envoi en cours…" : "Réserver une démo"}
      </button>
      <p className="form-note" style={{ marginTop: 14 }}>
        Un humain de notre équipe lit votre demande et vous revient le jour ouvrable suivant,
        en français du Québec — pas une réponse auto.
      </p>
    </form>
  );
}
