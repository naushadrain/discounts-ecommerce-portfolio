"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { routes } from "@/constants";
import { newsletterSchema, type NewsletterInput } from "@/validations/newsletter";

export function NewsletterForm({ endpoint }: { endpoint: string }) {
  const inputId = useId();
  const hintId = `${inputId}-privacy`;
  const errorId = `${inputId}-error`;
  const [confirmed, setConfirmed] = useState(false);
  const { register, handleSubmit, reset, setError, clearErrors, formState } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "", consent:false },
  });
  const { errors, isSubmitting } = formState;

  async function subscribe(values: NewsletterInput) {
    setConfirmed(false);
    clearErrors("root");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok || (response.status !== 204 && (await response.json())?.success !== true)) {
        throw new Error("Subscription was not confirmed.");
      }
      reset();
      setConfirmed(true);
    } catch {
      setError("root", { message: "We couldn’t confirm your subscription. Please try again." });
    }
  }

  return (
    <form onSubmit={handleSubmit(subscribe)} noValidate className="w-full max-w-lg">
      <label htmlFor={inputId} className="mb-2 block text-sm font-semibold text-white">Email address</label>
      <div className="flex flex-wrap gap-2 sm:flex-nowrap">
        <input
          {...register("email", { onChange: () => setConfirmed(false) })}
          id={inputId}
          type="email"
          autoComplete="email"
          required
          readOnly={isSubmitting}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${hintId} ${errorId}` : hintId}
          className="min-h-11 w-full min-w-0 rounded-md border border-white/30 bg-white/8 px-3 text-white placeholder:text-white/60"
        />
        <button type="submit" className="brand-button disabled:opacity-70" disabled={isSubmitting}>
          {isSubmitting ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <label className="mt-3 block text-sm text-white"><input type="checkbox" {...register("consent")} aria-invalid={!!errors.consent} aria-describedby={errors.consent?inputId+"-consent-error":hintId}/> I agree to receive newsletter updates.</label>
      {errors.consent && <p role="alert" id={inputId+"-consent-error"}>{errors.consent.message}</p>}
      <p id={hintId} className="mt-2 text-sm text-(--brand-on-dark-muted)">
        We use your email to send newsletter updates. See our <Link href={routes.privacy} className="underline underline-offset-4">Privacy Policy</Link>.
      </p>
      {errors.email && <p id={errorId} role="alert" className="mt-2 text-sm text-(--brand-highlight)">{errors.email.message}</p>}
      {errors.root && <p role="alert" className="mt-2 text-sm text-(--brand-highlight)">{errors.root.message}</p>}
      <p role="status" className="mt-2 text-sm text-white">{confirmed ? "You’re subscribed." : ""}</p>
    </form>
  );
}
