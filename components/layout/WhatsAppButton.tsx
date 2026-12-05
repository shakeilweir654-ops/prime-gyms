"use client";

import { MessageCircle } from "lucide-react";
import { site } from "@/content/site";

export function WhatsAppButton() {
  const { whatsappNumber, whatsappDefaultMessage } = site.contact;

  if (!whatsappNumber) return null;

  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappDefaultMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Prime Gyms on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 sm:bottom-8 sm:right-8"
    >
      <MessageCircle size={26} fill="currentColor" className="text-white" />
      <span className="absolute -inset-1 -z-10 rounded-full bg-[#25D366]/40 opacity-0 transition-opacity group-hover:opacity-100 animate-pulse" />
    </a>
  );
}
