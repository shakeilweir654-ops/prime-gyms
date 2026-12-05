"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Label, Input, Textarea, Select, FieldRow } from "./FormField";
import { Button } from "@/components/ui/Button";
import { site, whatsappLink } from "@/content/site";

type Status = "idle" | "success";

function fieldLabel(key: string) {
  return (
    {
      name: "your name",
      whatsapp: "your WhatsApp number",
      training: "a preferred training option",
      message: "a message",
    }[key] ?? key
  );
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [waUrl, setWaUrl] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const whatsapp = String(form.get("whatsapp") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const training = String(form.get("training") ?? "");
    const message = String(form.get("message") ?? "").trim();

    const missing: string[] = [];
    if (!name) missing.push("name");
    if (!whatsapp) missing.push("whatsapp");
    if (!training) missing.push("training");
    if (!message) missing.push("message");

    if (missing.length > 0) {
      setErrors([
        `Please add ${missing.map(fieldLabel).join(", ")}.`,
      ]);
      return;
    }

    const trainingLabel =
      site.enquiry.trainingOptions.find((opt) => opt.value === training)?.label ?? training;

    const fullMessage = [
      `Hello Prime Fitness, my name is ${name}.`,
      `I'm interested in: ${trainingLabel}.`,
      "",
      `WhatsApp: ${whatsapp}`,
      `Email: ${email || "-"}`,
      "",
      `Message: ${message}`,
    ].join("\n");

    const url = whatsappLink(fullMessage);
    setWaUrl(url);
    setErrors([]);
    setStatus("success");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 border border-white/10 bg-white/[0.03] px-8 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-prime-silver-light text-prime-black">
          <Check size={22} />
        </span>
        <h3 className="font-heading text-xl font-semibold uppercase tracking-wide text-prime-white">
          Opening WhatsApp
        </h3>
        <p className="max-w-sm text-sm text-prime-grey">
          We&apos;ve prepared your message for WhatsApp, where our team will respond
          directly. If it didn&apos;t open automatically, use the button below.
        </p>
        <Button href={waUrl} target="_blank" rel="noopener noreferrer" size="md">
          Open WhatsApp <ArrowUpRight size={16} />
        </Button>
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
          <Input id="name" name="name" type="text" autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="whatsapp" required>
            WhatsApp Number
          </Label>
          <Input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" />
        </div>
      </FieldRow>

      <FieldRow>
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" autoComplete="email" />
        </div>
        <div>
          <Label htmlFor="training-option" required>
            Preferred Training Option
          </Label>
          <Select id="training-option" name="training" defaultValue="">
            <option value="" disabled>
              Choose an option
            </option>
            {site.enquiry.trainingOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>
      </FieldRow>

      <div>
        <Label htmlFor="message" required>
          Message
        </Label>
        <Textarea id="message" name="message" rows={5} />
      </div>

      {errors.length > 0 && (
        <p role="alert" className="text-sm text-red-400">
          {errors[0]}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send Via WhatsApp
      </Button>
    </form>
  );
}
