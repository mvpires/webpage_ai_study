"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "test@test.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — the email is still visible/selectable below
    }
  }

  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-secondary/60 px-8 py-16 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Let&apos;s Talk
        </p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to scale your next project?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Reach out for game development or Unreal Engine consulting work.
          Technical consultations are free.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${EMAIL}`}>
            <Button size="default" variant="primary">
              Get a Technical Consultation
            </Button>
          </a>
          <Button
            size="default"
            variant="outline"
            onClick={handleCopy}
            aria-label="Copy email address to clipboard"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy Email"}
          </Button>
        </div>

        <p role="status" aria-live="polite" className="mt-4 h-4 text-sm text-accent">
          {copied ? `${EMAIL} copied to clipboard` : ""}
        </p>
      </div>
    </section>
  );
}
