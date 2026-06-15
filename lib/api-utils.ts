import { NextResponse } from "next/server";

export function apiError(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status });
}

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function parseSignerEmails(raw: string): string[] {
  return raw
    .split(/[,;\n]+/)
    .map((email) => email.trim())
    .filter(Boolean);
}

export function validateSignerEmails(raw: string): string | null {
  const emails = parseSignerEmails(raw);
  if (emails.length === 0) {
    return "At least one signer email is required.";
  }

  const invalid = emails.find((email) => !EMAIL_REGEX.test(email));
  if (invalid) {
    return `Invalid email address: ${invalid}`;
  }

  return null;
}
