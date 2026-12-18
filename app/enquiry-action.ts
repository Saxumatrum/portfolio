"use server";

import { headers } from "next/headers";
import { sendMail } from "./lib/smtp";

export type EnquiryState = { ok: boolean; error?: string };

const hits = new Map<string, number[]>(); // per-IP submissions in the last hour (per instance; enough for a contact form)

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const get = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const name = get("name", 100);
  const business = get("business", 150);
  const contact = get("contact", 150);
  const need = get("need", 1500);
  const page = get("page", 100);

  // Bots: a hidden field people never see, and forms sent faster than a person could type.
  if (get("website", 200) || Date.now() - Number(get("t", 20)) < 3000) return { ok: true };
  if (!name || !business || !contact) return { ok: false, error: "Please fill in your name, business and email or phone." };
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  if (!isEmail && contact.replace(/\D/g, "").length < 9)
    return { ok: false, error: "That doesn't look like an email address or phone number." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= 5) return { ok: false, error: "Too many messages from here. Please email hello@adjetei.com instead." };
  hits.set(ip, [...recent, now]);

  try {
    await sendMail({
      from: "hello@adjetei.com",
      fromName: "adjetei.com enquiry",
      to: "adjetei@adjetei.com",
      replyTo: isEmail ? contact : undefined,
      subject: `Enquiry: ${business} (${name})`,
      text: [
        `Name: ${name}`,
        `Business: ${business}`,
        `Contact: ${contact}`,
        `Page: ${page || "(unknown)"}`,
        "",
        "What takes up their time:",
        need || "(left blank)",
        "",
        isEmail ? "Reply to this email to answer them directly." : "They left a phone number, not an email.",
      ].join("\n"),
    });
    return { ok: true };
  } catch (e) {
    console.error("enquiry send failed", e);
    return { ok: false, error: "Sorry, that didn't send. Please email hello@adjetei.com and I'll reply within a day." };
  }
}
