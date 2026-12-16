"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowUpRight } from "lucide-react";

type QuoteFormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  venue: string;
  message: string;
};

type FormNotice = {
  kind: "success" | "error";
  message: string;
};

export function QuoteForm() {
  const [notice, setNotice] = useState<FormNotice | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<QuoteFormValues>();

  const submitQuote = async (values: QuoteFormValues) => {
    setNotice(null);
    try {
      const response = await fetch("/api/quote-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const result = await response.json() as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Your request could not be sent. Please try again.");
      }

      reset();
      setNotice({ kind: "success", message: result.message || "Your request has been received." });
    } catch (error) {
      setNotice({
        kind: "error",
        message: error instanceof Error
          ? error.message
          : "Your request could not be sent. Please try again or contact us by WhatsApp."
      });
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit(submitQuote)} noValidate>
      <p className="form-heading">Tell us about your project</p>
      <label htmlFor="quote-name">Your name</label>
      <input id="quote-name" autoComplete="name" maxLength={120} placeholder="How should we address you?" aria-invalid={Boolean(errors.name)} {...register("name", { required: "Please enter your name.", minLength: { value: 2, message: "Enter at least 2 characters." }, maxLength: 120 })} />
      {errors.name && <span className="field-error">{errors.name.message}</span>}

      <label htmlFor="quote-email">Email address</label>
      <input id="quote-email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} {...register("email", { required: "Please enter your email.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." }, maxLength: 254 })} />
      {errors.email && <span className="field-error">{errors.email.message}</span>}

      <label htmlFor="quote-phone">Phone number <span>(optional)</span></label>
      <input id="quote-phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+254 ..." {...register("phone", { maxLength: { value: 40, message: "Keep the phone number under 40 characters." } })} />
      {errors.phone && <span className="field-error">{errors.phone.message}</span>}

      <label htmlFor="quote-service">What do you need?</label>
      <select id="quote-service" defaultValue="" aria-invalid={Boolean(errors.service)} {...register("service", { required: "Please choose a service." })}>
        <option value="" disabled>Select a service</option>
        <option>Professional Audio</option>
        <option>Visual Production</option>
        <option>Electrical Solutions</option>
        <option>Multiple services</option>
        <option>Something else</option>
      </select>
      {errors.service && <span className="field-error">{errors.service.message}</span>}

      <label htmlFor="quote-date">Event date <span>(optional)</span></label>
      <input id="quote-date" type="date" {...register("eventDate")} />

      <label htmlFor="quote-venue">Venue or location <span>(optional)</span></label>
      <input id="quote-venue" maxLength={300} placeholder="Town, venue or site" {...register("venue", { maxLength: { value: 300, message: "Keep the venue under 300 characters." } })} />
      {errors.venue && <span className="field-error">{errors.venue.message}</span>}

      <label htmlFor="quote-message">A little about your project</label>
      <textarea id="quote-message" rows={3} maxLength={5000} placeholder="Event, requirements or anything else we should know..." aria-invalid={Boolean(errors.message)} {...register("message", { required: "Tell us a little about your project.", minLength: { value: 10, message: "Please add a few more details." }, maxLength: 5000 })} />
      {errors.message && <span className="field-error">{errors.message.message}</span>}

      <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending request" : "Request a quote"} <ArrowUpRight size={15} />
      </button>
      <p className={`form-status${notice ? ` is-${notice.kind}` : ""}`} role="status" aria-live="polite" aria-atomic="true">
        {notice?.message}
      </p>
      <p className="form-disclaimer">Your enquiry is stored securely for our team to follow up. Contact us directly by phone or WhatsApp if you need urgent help.</p>
    </form>
  );
}
