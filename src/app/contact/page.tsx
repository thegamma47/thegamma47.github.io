"use client";

import React, { useState } from "react";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject || `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNotice(true);
  };

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">CONTACT</p>
          <h1 className="text-headline-xl text-on-surface">Get in Touch</h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Seeking entry-level AI Engineer, RAG/LLM Systems, and MERN
            Full-Stack Developer roles.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-outline-variant/60 bg-surface-container-low p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-emerald-400">
                  {PROFILE.availability}
                </span>
              </div>
              <div className="space-y-2">
                <div className="text-label-caps text-on-surface-variant">
                  DIRECT EMAIL
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-on-surface hover:underline break-all"
                >
                  <Mail className="h-4 w-4 text-on-surface-variant shrink-0" />
                  {PROFILE.email}
                </a>
                <div className="font-mono text-xs text-on-surface-variant pt-1">
                  {PROFILE.phone} · {PROFILE.location}
                </div>
              </div>
            </div>

            <div className="border border-outline-variant/60 bg-surface-container-low p-6 space-y-3">
              <div className="text-label-caps text-on-surface-variant">
                PROFILES
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface hover:opacity-80"
                  >
                    GitHub (@thegamma47) <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-on-surface hover:opacity-80"
                  >
                    LinkedIn (/in/abhayrajpoot7380) <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 border border-outline-variant/60 bg-surface-container-low p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-2">
                <span className="text-label-caps text-on-surface-variant">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Sharma"
                  className="w-full border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-label-caps text-on-surface-variant">
                  Your Email
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-label-caps text-on-surface-variant">
                Subject
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineering Internship / Collaboration"
                className="w-full border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-label-caps text-on-surface-variant">
                Message
              </span>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role or project..."
                className="w-full border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 text-xs font-semibold tracking-wider uppercase hover:opacity-90 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              Open Email Draft
            </button>

            {sentNotice && (
              <p className="font-mono text-xs text-emerald-400">
                Email client opened with your message to {PROFILE.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
