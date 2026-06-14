"use client";

import { useState } from "react";
import Link from "next/link";
import { calculatorDefaults } from "@/lib/data";

const cad = (n: number) =>
  new Intl.NumberFormat("fr-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0
  }).format(Math.max(0, Math.round(n)));

export function MissedCallCalculator() {
  const [missed, setMissed] = useState(calculatorDefaults.missedPerWeek);
  const [value, setValue] = useState(calculatorDefaults.clientValue);
  const [conv, setConv] = useState(Math.round(calculatorDefaults.conversionRate * 100));

  const missedPerYear = missed * 52;
  const lostClients = missedPerYear * (conv / 100);
  const lostRevenue = lostClients * value;
  const recovered = lostRevenue * calculatorDefaults.recaptureRate;

  return (
    <div className="calculator">
      <div className="calc-inputs">
        <label className="calc-field">
          <span className="field-label">Appels / demandes manqués par semaine</span>
          <div className="calc-control">
            <input
              type="range"
              min={0}
              max={50}
              value={missed}
              onChange={(e) => setMissed(Number(e.target.value))}
              aria-label="Appels manqués par semaine"
            />
            <output>{missed}</output>
          </div>
        </label>

        <label className="calc-field">
          <span className="field-label">Valeur moyenne d’un nouveau client</span>
          <div className="calc-control">
            <input
              type="range"
              min={50}
              max={2000}
              step={10}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              aria-label="Valeur moyenne d’un client"
            />
            <output>{cad(value)}</output>
          </div>
        </label>

        <label className="calc-field">
          <span className="field-label">Appels qui deviennent clients</span>
          <div className="calc-control">
            <input
              type="range"
              min={5}
              max={80}
              value={conv}
              onChange={(e) => setConv(Number(e.target.value))}
              aria-label="Taux de conversion des appels"
            />
            <output>{conv}%</output>
          </div>
        </label>
      </div>

      <div className="calc-results">
        <div className="calc-result">
          <small>Revenu perdu estimé / an</small>
          <strong>{cad(lostRevenue)}</strong>
          <span>~{Math.round(lostClients)} clients potentiels par année.</span>
        </div>
        <div className="calc-result highlight">
          <small>Récupérable avec une réponse rapide / an</small>
          <strong>{cad(recovered)}</strong>
          <span>Une bonne partie de ce revenu se rattrape en répondant à temps, automatiquement.</span>
        </div>
        <Link className="btn btn-primary" href="/demo">
          Réserver une démo
        </Link>
      </div>

      <p className="calc-note">
        Estimations à titre indicatif seulement, basées sur vos hypothèses et un taux de
        récupération prudent. Les résultats réels varient selon votre secteur et votre volume.
      </p>
    </div>
  );
}
