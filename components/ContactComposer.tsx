"use client";

import { useMemo, useState } from "react";
import { company } from "@/content/company";
import {
  audienceLabels,
  businessServices,
  schoolServices,
  type Audience,
} from "@/content/services";
import { buildWhatsAppUrl, createWhatsAppMessage } from "@/lib/whatsapp";

export function ContactComposer() {
  const [audience, setAudience] = useState<Audience>("schools-edtech");
  const services = audience === "schools-edtech" ? schoolServices : businessServices;
  const [serviceId, setServiceId] = useState(schoolServices[0].id);
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [requirement, setRequirement] = useState("");

  const currentServices = audience === "schools-edtech" ? schoolServices : businessServices;
  const selectedService =
    currentServices.find((service) => service.id === serviceId) ?? currentServices[0];

  const message = useMemo(
    () =>
      createWhatsAppMessage({
        topic: selectedService.whatsappTopic,
        audience: audienceLabels[audience],
        name,
        organisation,
        requirement,
        sourcePage: "Contact",
      }),
    [audience, name, organisation, requirement, selectedService.whatsappTopic],
  );

  function chooseAudience(next: Audience) {
    const nextServices = next === "schools-edtech" ? schoolServices : businessServices;
    setAudience(next);
    setServiceId(nextServices[0].id);
  }

  return (
    <div className="contact-composer">
      <div className="composer-controls">
        <fieldset>
          <legend>Choose the kind of organisation</legend>
          <div className="choice-grid">
            {(Object.keys(audienceLabels) as Audience[]).map((key) => (
              <button
                type="button"
                key={key}
                className={audience === key ? "selected" : ""}
                aria-pressed={audience === key}
                onClick={() => chooseAudience(key)}
              >
                <span>{audienceLabels[key]}</span>
                <span aria-hidden="true">{audience === key ? "✓" : "→"}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Select a service</legend>
          <div className="service-chips">
            {services.map((service) => (
              <button
                type="button"
                key={service.id}
                className={serviceId === service.id ? "selected" : ""}
                aria-pressed={serviceId === service.id}
                onClick={() => setServiceId(service.id)}
              >
                {service.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="input-grid">
          <label>
            <span>Your name <small>optional</small></span>
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} autoComplete="name" />
          </label>
          <label>
            <span>Organisation <small>optional</small></span>
            <input value={organisation} onChange={(event) => setOrganisation(event.target.value)} maxLength={120} autoComplete="organization" />
          </label>
          <label className="requirement-field">
            <span>One-sentence requirement <small>optional</small></span>
            <textarea value={requirement} onChange={(event) => setRequirement(event.target.value)} maxLength={500} rows={4} />
            <small>{requirement.length}/500</small>
          </label>
        </div>
      </div>

      <aside className="message-preview" aria-live="polite">
        <p className="preview-label">Your WhatsApp draft</p>
        <pre>{message}</pre>
        <p className="privacy-note">
          Your details stay in this browser until you continue. WhatsApp will open with
          a draft; nothing is sent to PANDA until you press Send in WhatsApp.
        </p>
        <a
          className="button button-primary"
          href={buildWhatsAppUrl({ number: company.whatsappNumber, message })}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Continue on WhatsApp about ${selectedService.name}`}
        >
          <span>Continue on WhatsApp</span>
          <span className="button-arrow" aria-hidden="true">↗</span>
        </a>
      </aside>
    </div>
  );
}
