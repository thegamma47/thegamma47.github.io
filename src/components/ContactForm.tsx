"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";

const ROLE = "A job or internship";
const TYPES = [
  ROLE,
  "A new web app",
  "An AI feature or chatbot",
  "Fixing or extending existing code",
  "Something else",
];

/** Writes the enquiry as an email. The site has no server, so the visitor sends it themselves. */
export function ContactForm() {
  const [status, setStatus] = useState("");
  const [type, setType] = useState(ROLE);
  const isRole = type === ROLE;

  const compose = (form: HTMLFormElement) => {
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      get("message"),
      "",
      get("when") && `Timeline: ${get("when")}`,
      get("budget") && `Budget: ${get("budget")}`,
      `From: ${get("name")}`,
    ].filter((l, i) => i === 1 || l);
    return { subject: `${get("type")}: ${get("name")}`, body: lines.join("\n") };
  };

  const openEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { subject, body } = compose(e.currentTarget);
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      `Your email app should open with the message ready to send. If it doesn't, copy the message and send it to ${PROFILE.email}.`
    );
  };

  const copy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const { subject, body } = compose(form);
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setStatus(`Message copied. Paste it into an email to ${PROFILE.email}.`);
    } catch {
      setStatus(`Your browser blocked copying. Please write to ${PROFILE.email} directly.`);
    }
  };

  return (
    <form onSubmit={openEmail} className="space-y-6 rounded-sm bg-surface-container-low p-6 sm:p-9">
      <label className="block">
        <span className="mb-2 block font-semibold">Your name</span>
        <input name="name" required autoComplete="name" className="field" />
      </label>
      <label className="block">
        <span className="mb-2 block font-semibold">What is it about?</span>
        <select
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="field"
        >
          {TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block font-semibold">{isRole ? "Tell me about the role" : "What do you need?"}</span>
        <textarea
          name="message"
          required
          rows={6}
          className="field"
          placeholder={
            isRole ? "The company, the work and where it's based" : "What should it do, and who will use it?"
          }
        />
      </label>
      {!isRole && (
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block font-semibold">
            Timeline <span className="font-normal text-on-surface-variant">(optional)</span>
          </span>
          <input name="when" className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block font-semibold">
            Budget <span className="font-normal text-on-surface-variant">(optional)</span>
          </span>
          <input name="budget" className="field" />
        </label>
      </div>
      )}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-main">
          Open in my email app
        </button>
        <button type="button" onClick={copy} className="btn btn-line">
          Copy message
        </button>
      </div>
      <p role="status" className="min-h-6 leading-relaxed">
        {status}
      </p>
    </form>
  );
}
