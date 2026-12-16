import { NextResponse } from "next/server";
import { getSupabaseConfig } from "@/lib/supabase/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const services = new Set([
  "Professional Audio",
  "Visual Production",
  "Electrical Solutions",
  "Multiple services",
  "Something else"
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  if (!getSupabaseConfig()) {
    return NextResponse.json(
      { error: "Quote requests are not available yet. Please contact us by email or WhatsApp." },
      { status: 503 }
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return NextResponse.json({ error: "The request is too large." }, { status: 413 });
  }

  const rawBody = await request.text();
  if (rawBody.length > 16_384) {
    return NextResponse.json({ error: "The request is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
    }
    throw error;
  }

  if (!isRecord(payload)) {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  const name = text(payload.name);
  const email = text(payload.email).toLowerCase();
  const phone = text(payload.phone);
  const service = text(payload.service);
  const eventDate = text(payload.eventDate);
  const venue = text(payload.venue);
  const message = text(payload.message);

  const valid =
    name.length >= 2 &&
    name.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    email.length <= 254 &&
    (!phone || phone.length <= 40) &&
    services.has(service) &&
    (!eventDate || isValidDate(eventDate)) &&
    venue.length <= 300 &&
    message.length >= 10 &&
    message.length <= 5000;

  if (!valid) {
    return NextResponse.json(
      { error: "Check the form fields and correct any highlighted information." },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("quote_requests").insert({
    name,
    email,
    phone: phone || null,
    service,
    event_date: eventDate || null,
    venue: venue || null,
    message
  });

  if (error) {
    console.error("Quote request could not be saved", { code: error.code });
    return NextResponse.json(
      { error: "We couldn't save your request right now. Please try again or contact us directly." },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { message: "Thanks, your request has been received. Our team will be in touch." },
    { status: 201 }
  );
}
