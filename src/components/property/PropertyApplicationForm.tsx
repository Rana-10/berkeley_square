"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type FormState = "idle" | "submitting" | "success" | "error";

export function PropertyApplicationForm({ propertyId }: { propertyId: number }) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // React clears event.currentTarget once the handler yields, so keep the form for after the await
    const form = event.currentTarget;
    setFormState("submitting");
    setMessage("");

    const formData = new FormData(form);
    const documentUrls = String(formData.get("guest_document_upload_urls") ?? "")
      .split(/\s+/)
      .filter(Boolean);

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property_id: propertyId,
          guest_first_name: formData.get("guest_first_name"),
          guest_last_name: formData.get("guest_last_name"),
          guest_email: formData.get("guest_email"),
          guest_phone_number: formData.get("guest_phone_number"),
          guest_current_address: formData.get("guest_current_address"),
          message_from_applicant: formData.get("message_from_applicant"),
          guest_document_upload_urls: documentUrls.length > 0 ? documentUrls : null,
        }),
      });

      const body = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        setFormState("error");
        setMessage(body?.error ?? "Unable to submit your application.");
        return;
      }

      form.reset();
      setFormState("success");
      setMessage("Application received. A member of the team will review it shortly.");
    } catch {
      setFormState("error");
      setMessage("Unable to reach the server. Please check your connection and try again.");
    }
  }

  return (
    <form id="apply" onSubmit={handleSubmit} className="rounded-2xl border border-white/10 [html.light_&]:border-[#E4DFD4] bg-black/40 [html.light_&]:bg-white [html.light_&]:shadow-[0_10px_30px_rgba(24,24,24,0.04)] p-6">
      <div className="mb-5">
        <p className="eyebrow">Online Application</p>
        <h2 className="mt-2 text-2xl font-bold text-white [html.light_&]:text-[#121316]">Apply for this property</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Input name="guest_first_name" placeholder="First name" aria-label="First name" autoComplete="given-name" required />
        <Input name="guest_last_name" placeholder="Last name" aria-label="Last name" autoComplete="family-name" required />
        <Input name="guest_email" placeholder="Email" aria-label="Email" autoComplete="email" required type="email" />
        <Input name="guest_phone_number" placeholder="Phone number" aria-label="Phone number" autoComplete="tel" required type="tel" />
      </div>

      <Textarea name="guest_current_address" placeholder="Current address, including postcode" aria-label="Current address" autoComplete="street-address" required />
      <Textarea name="message_from_applicant" placeholder="Message to landlord/admin" aria-label="Message" />
      <Textarea
        name="guest_document_upload_urls"
        placeholder="Links to supporting documents (optional, one per line)"
        aria-label="Links to supporting documents"
      />

      {message && (
        <p role="status" className={formState === "error" ? "mt-4 text-sm text-red-700" : "mt-4 text-sm text-emerald-700"}>
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={formState === "submitting"}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-legacy-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-legacy-deepRed disabled:opacity-60"
      >
        <Send size={15} />
        {formState === "submitting" ? "Submitting" : "Submit application"}
      </button>
    </form>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="focus-ring rounded-xl border border-white/15 [html.light_&]:border-[#E4DFD4] bg-white/5 [html.light_&]:bg-white px-4 py-3 text-sm text-white [html.light_&]:text-[#121316] placeholder:text-slate-500 [html.light_&]:placeholder:text-[#9E9B94]"
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={3}
      className="focus-ring mt-3 w-full rounded-xl border border-white/15 [html.light_&]:border-[#E4DFD4] bg-white/5 [html.light_&]:bg-white px-4 py-3 text-sm text-white [html.light_&]:text-[#121316] placeholder:text-slate-500 [html.light_&]:placeholder:text-[#9E9B94]"
    />
  );
}
