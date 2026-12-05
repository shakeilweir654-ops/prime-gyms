"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { Label, Input, Textarea, FieldRow, RadioPillGroup } from "./FormField";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [interest, setInterest] = useState<string>(
    site.membership.interestOptions[0].value
  );
  const [arrangement, setArrangement] = useState<string>(
    site.membership.trainingArrangementOptions[0].value
  );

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
          formType: "membership",
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          interest,
          trainingArrangement: arrangement,
          goals: form.get("goals"),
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
          Enquiry received
        </h3>
        <p className="max-w-sm text-sm text-prime-grey">
          Thank you for your interest in Prime Gyms. A member of our team will follow
          up with you directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FieldRow>
        <div>
          <Label htmlFor="name" required>
            Full Name
          </Label>
          <Input id="name" name="name" type="text" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="email" required>
            Email
          </Label>
          <Input id="email" name="email" type="email" required autoComplete="email" />
        </div>
      </FieldRow>

      <FieldRow>
        <div>
          <Label htmlFor="phone">Telephone Number</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div>
          <Label htmlFor="goals">Fitness Goals</Label>
          <Input id="goals" name="goals" type="text" placeholder="e.g. strength, fat loss, general fitness" />
        </div>
      </FieldRow>

      <div>
        <Label htmlFor="interest">I&apos;m interested in</Label>
        <RadioPillGroup
          name="interest"
          options={[...site.membership.interestOptions]}
          value={interest}
          onChange={setInterest}
        />
      </div>

      <div>
        <Label htmlFor="trainingArrangement">Preferred training arrangement</Label>
        <RadioPillGroup
          name="trainingArrangement"
          options={[...site.membership.trainingArrangementOptions]}
          value={arrangement}
          onChange={setArrangement}
        />
      </div>

      <div>
        <Label htmlFor="message" required>
          Additional Message
        </Label>
        <Textarea id="message" name="message" rows={5} required />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending
          </>
        ) : (
          "Submit Enquiry"
        )}
      </Button>
    </form>
  );
}
