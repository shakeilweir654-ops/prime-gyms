"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { Label, Input, Textarea, Select, FieldRow } from "./FormField";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          category: form.get("category"),
          message: form.get("message"),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      formEl.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 border border-white/10 bg-white/[0.03] px-8 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-prime-silver-light text-prime-black">
          <Check size={22} />
        </span>
        <h3 className="font-heading text-xl font-semibold uppercase tracking-wide text-prime-white">
          Message sent
        </h3>
        <p className="max-w-sm text-sm text-prime-grey">
          Thanks for reaching out — the Prime Gyms team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FieldRow>
        <div>
          <Label htmlFor="c-name" required>
            Name
          </Label>
          <Input id="c-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="c-email" required>
            Email
          </Label>
          <Input id="c-email" name="email" type="email" required autoComplete="email" />
        </div>
      </FieldRow>

      <FieldRow>
        <div>
          <Label htmlFor="c-phone">Telephone Number</Label>
          <Input id="c-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="c-category">Enquiry Category</Label>
          <Select id="c-category" name="category" defaultValue={site.enquiry.categories[0].value}>
            {site.enquiry.categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </Select>
        </div>
      </FieldRow>

      <div>
        <Label htmlFor="c-message" required>
          Message
        </Label>
        <Textarea id="c-message" name="message" rows={5} required />
      </div>

      {status === "error" && <p className="text-sm text-red-400">{error}</p>}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
