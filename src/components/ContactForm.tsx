"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "./Button";
import {
  helpOptions,
  budgetOptions,
  christmasOffer,
  creativeHelpOption,
  photographyHelpOption,
  pressHelpOption,
  callHelpOption,
} from "@/lib/data";

type Status = "idle" | "submitting" | "success" | "error";

const subscribeNothing = () => () => {};

const inputClasses =
  "w-full border-b border-line bg-transparent py-3 text-base text-fg placeholder:text-fg-50 focus:border-fg focus:outline-none";

export default function ContactForm({ offerActive = false }: { offerActive?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  // The thank-you note is much shorter than the form, so bring it into view once sent.
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status !== "success" || !sentRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sentRef.current.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    sentRef.current.focus({ preventScroll: true });
  }, [status]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[] | null>(null);

  // Arriving from the Creative side pre-selects that need and adjusts the prompt.
  // Arriving from the first-projects offer (?for=first-projects) does the same, and from the
  // press kit pack (?for=press) pre-selects that option instead. The enquiry email is
  // quietly marked either way so you can tell where it came from.
  const source = useSyncExternalStore(
    subscribeNothing,
    () => new URLSearchParams(window.location.search).get("for") ?? "",
    () => ""
  );
  const forFirstProjects = source === "first-projects";
  const forPress = source === "press";
  const forCall = source === "call";
  const forPhotography = source === "photography";
  const forEstimate = source === "estimate";
  // The price estimator sends its summary along, to start the message from.
  const estimate = useSyncExternalStore(
    subscribeNothing,
    () => (forEstimate ? (new URLSearchParams(window.location.search).get("est") ?? "").slice(0, 900) : ""),
    () => "",
  );
  const forCreative = source === "creative" || forFirstProjects || forPress || forPhotography;
  const helpNeeded = picked ??
    (forCall
      ? [callHelpOption]
      : forPress
        ? [pressHelpOption]
        : forPhotography
          ? [photographyHelpOption]
          : forCreative
            ? [creativeHelpOption]
            : []);

  function toggleHelp(option: string) {
    setPicked(
      helpNeeded.includes(option)
        ? helpNeeded.filter((item) => item !== option)
        : [...helpNeeded, option]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      company: formData.get("company"),
      email: formData.get("email"),
      website: formData.get("website"),
      helpNeeded,
      budget: formData.get("budget"),
      details: formData.get("details"),
      christmasOffer: formData.get("christmasOffer") === "on",
      source: forFirstProjects
        ? "first-projects"
        : forPress
          ? "press"
          : forCall
            ? "call"
            : forPhotography
              ? "photography"
              : forEstimate
                ? "estimate"
                : undefined,
      hp: formData.get("hp"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Something went wrong sending your enquiry.");
      }

      setStatus("success");
      form.reset();
      setPicked([]);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong sending your enquiry."
      );
    }
  }

  if (status === "success") {
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="border border-line bg-surface-2 px-8 py-16 text-center outline-none">
        <p className="font-mono-label text-xs text-fg-70">Enquiry sent</p>
        <h3 className="font-display mt-4 text-3xl font-medium text-fg">
          Thanks, that&apos;s with me.
        </h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-fg-70">
          I read every enquiry myself and reply within one to two working
          days. Speak soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-12" noValidate>
      <input
        type="text"
        name="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" required>
          <input id="name" name="name" type="text" required autoComplete="name" className={inputClasses} />
        </Field>

        <Field label="Email" htmlFor="email" required>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClasses} />
        </Field>
      </div>

      <fieldset>
        <legend className="font-mono-label text-xs text-fg-70">
          What do you need help with?
        </legend>
        <p className="mt-3 text-sm text-fg-70">Tap everything that applies. You can pick more than one.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {helpOptions.map((option) => {
            const active = helpNeeded.includes(option);
            return (
              <button
                type="button"
                key={option}
                onClick={() => toggleHelp(option)}
                aria-pressed={active}
                className={`font-mono-label group/opt flex items-center gap-3 border-2 px-4 py-2.5 text-[11px] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] ${
                  active
                    ? "border-cream bg-cream text-ink"
                    : "border-fg/45 bg-surface-2 text-fg hover:border-fg hover:bg-surface-3"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border text-[10px] leading-none transition-colors ${
                    active
                      ? "border-ink bg-ink text-cream"
                      : "border-fg/50 bg-surface group-hover/opt:border-fg"
                  }`}
                >
                  {active ? "✓" : ""}
                </span>
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Field
        label={
          forCall
            ? "When are you free, and what would you like to talk about?"
            : forCreative
              ? "Tell me about you and what you're building"
              : "Tell me a bit about the project"
        }
        htmlFor="details"
      >
        <textarea
          key={estimate}
          id="details"
          name="details"
          defaultValue={estimate}
          rows={estimate ? 6 : 4}
          className={`${inputClasses} resize-none`}
        />
      </Field>

      {offerActive && (
        <label className="flex cursor-pointer items-start gap-4 border border-line bg-surface-2 p-5 has-[:checked]:border-fg">
          <input
            type="checkbox"
            name="christmasOffer"
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-green)]"
          />
          <span>
            <span className="font-mono-label block text-[11px] text-fg">
              Christmas offer · {christmasOffer.discount} off
            </span>
            <span className="mt-1.5 block text-sm leading-relaxed text-fg-70">
              I&apos;m a first-time client, please apply the offer. Booking by{" "}
              {christmasOffer.endsLabel}.
            </span>
          </span>
        </label>
      )}

      <details className="group border-t border-line pt-6">
        <summary className="font-mono-label flex cursor-pointer list-none items-center gap-3 text-xs text-fg-70 hover:text-fg [&::-webkit-details-marker]:hidden">
          <span
            aria-hidden="true"
            className="relative h-3 w-3 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-current after:transition-transform after:duration-300 group-open:after:scale-y-0"
          />
          Add more detail (optional)
        </summary>

        <div className="mt-8 space-y-10">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            <Field label="Company" htmlFor="company">
              <input id="company" name="company" type="text" autoComplete="organization" className={inputClasses} />
            </Field>

            <Field label="Website" htmlFor="website">
              <input
                id="website"
                name="website"
                type="url"
                placeholder="https://"
                autoComplete="url"
                className={inputClasses}
              />
            </Field>
          </div>

          <fieldset>
            <legend className="font-mono-label text-xs text-fg-70">
              Approximate project budget
            </legend>
            <p className="mt-3 text-sm text-fg-70">Pick one. A rough idea is fine.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {budgetOptions.map((option) => (
                <label
                  key={option}
                  className="font-mono-label group/opt has-[:checked]:border-cream has-[:checked]:bg-cream has-[:checked]:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg flex cursor-pointer items-center gap-3 border-2 border-fg/45 bg-surface-2 px-4 py-2.5 text-[11px] text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-fg hover:bg-surface-3 active:scale-[0.97]"
                >
                  <input type="radio" name="budget" value={option} className="sr-only" />
                  <span
                    aria-hidden="true"
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-fg/50 bg-surface before:h-2 before:w-2 before:rounded-full before:bg-cream before:opacity-0 group-has-[:checked]/opt:border-ink group-has-[:checked]/opt:bg-ink group-has-[:checked]/opt:before:opacity-100"
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </details>

      {status === "error" && (
        <p role="alert" className="border border-fg/20 bg-fg/5 px-4 py-3 text-sm text-fg">
          {errorMessage} Please try again, or email us directly.
        </p>
      )}

      <div className="flex flex-col gap-5">
        <div>
          <Button type="submit" disabled={status === "submitting"} className="disabled:opacity-60">
            {status === "submitting" ? "Sending…" : "Send enquiry"}
          </Button>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-fg-70">
          I&apos;ll only use your details to reply to you. See the{" "}
          <Link href="/privacy" className="underline">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="font-mono-label text-xs text-fg-70">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="mt-3">{children}</div>
    </div>
  );
}
