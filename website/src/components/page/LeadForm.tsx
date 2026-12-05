"use client";

import { useState } from "react";
import { Gennie } from "@/components/Gennie";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-aqua-700 focus:ring-2 focus:ring-aqua/40";

/**
 * Lead form shell. Not wired to a backend yet: connect to the HubSpot Forms API
 * (or your booking tool) before launch. Until then it shows a clear notice on submit.
 */
export function LeadForm({
  question,
  options,
  submit,
  askMessage = true,
}: {
  question: string;
  options: string[];
  submit: string;
  askMessage?: boolean;
}) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-ink shadow-[0_30px_80px_-40px_rgb(14_94_102/0.5)]">
        <Gennie pose="cheer" size={96} float className="mb-4" title="Gennie celebrating" />
        <p className="text-2xl font-semibold">
          Thanks, that&apos;s everything we need.
        </p>
        <p className="mt-3 leading-relaxed text-ink-soft">
          We respond within one business day with a few times for the call.
        </p>
        <p className="mt-6 rounded-xl bg-amber-100 px-4 py-3 font-mono text-xs text-amber-900">
          Preview only: this form isn&apos;t connected yet. Wire it to HubSpot
          Forms before launch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 rounded-3xl border border-line bg-white p-7 text-ink shadow-[0_30px_80px_-40px_rgb(14_94_102/0.5)] sm:grid-cols-2 sm:p-9"
    >
      <label className="grid gap-1.5 text-sm font-medium">
        First name *
        <input
          required
          name="firstName"
          autoComplete="given-name"
          placeholder="Enter your first name"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Last name *
        <input
          required
          name="lastName"
          autoComplete="family-name"
          placeholder="Enter your last name"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Work email *
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        Company *
        <input
          required
          name="company"
          autoComplete="organization"
          placeholder="Company name"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
        {question}
        <select
          name="focus"
          defaultValue={options[options.length - 1]}
          className={field}
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      {askMessage && (
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          What should improve first? *
          <textarea
            required
            name="message"
            rows={4}
            placeholder="Tell us what feels messy, slow, unclear or underused."
            className={field}
          />
        </label>
      )}
      <button
        type="submit"
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700 sm:col-span-2"
      >
        {submit} →
      </button>
      <p className="text-center text-xs text-ink-soft sm:col-span-2">
        No commitment. Just clarity. We respond within one business day.
      </p>
    </form>
  );
}
