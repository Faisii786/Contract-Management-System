"use client";

import { FormEvent, KeyboardEvent, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { IconFile, IconUpload } from "@/components/icons";
import { Alert } from "@/components/UiStates";
import { Button } from "@/components/ui/Button";
import { ButtonShimmer, FormSkeleton } from "@/components/ui/Shimmer";
import { Card } from "@/components/ui/Card";
import { FormField, Select, inputClassName } from "@/components/ui/FormField";
import {
  DEMO_MODE,
  DEMO_SUCCESS_MESSAGE,
  DEMO_UPLOAD_DELAY_MS,
} from "@/lib/demo-config";
import { demoDelay } from "@/lib/demo-data";
import {
  isValidEmail,
  parseSignerEmails,
  validateSignerEmails,
} from "@/lib/api-utils";
import {
  DEFAULT_DOCUMENT_TYPE,
  DEFAULT_SIGNER_EMAILS,
  DEFAULT_SIGNING_MODE,
  DOCUMENT_TYPES,
  SIGNING_MODES,
  type DocumentType,
  type SigningMode,
} from "@/lib/sharepoint-columns";

function initialSignerEmails(): string[] {
  return parseSignerEmails(DEFAULT_SIGNER_EMAILS);
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [signerEmailList, setSignerEmailList] = useState(initialSignerEmails);
  const [emailInput, setEmailInput] = useState("");
  const [emailInputError, setEmailInputError] = useState<string | null>(null);
  const [documentType, setDocumentType] = useState<DocumentType>(DEFAULT_DOCUMENT_TYPE);
  const [signingMode, setSigningMode] = useState<SigningMode>(DEFAULT_SIGNING_MODE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const signerEmails = signerEmailList.join(", ");

  function resetSignerEmails() {
    setSignerEmailList(initialSignerEmails());
    setEmailInput("");
    setEmailInputError(null);
  }

  function addSignerEmail() {
    const email = emailInput.trim();
    setEmailInputError(null);

    if (!email) {
      setEmailInputError("Enter an email address.");
      return;
    }

    if (!isValidEmail(email)) {
      setEmailInputError("Enter a valid email address.");
      return;
    }

    if (signerEmailList.some((e) => e.toLowerCase() === email.toLowerCase())) {
      setEmailInputError("This email is already added.");
      return;
    }

    setSignerEmailList((prev) => [...prev, email]);
    setEmailInput("");
  }

  function removeSignerEmail(email: string) {
    setSignerEmailList((prev) => prev.filter((e) => e !== email));
    setEmailInputError(null);
  }

  function handleEmailInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSignerEmail();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!file) {
      setError("Please select a PDF file.");
      return;
    }

    const emailError = validateSignerEmails(signerEmails);
    if (emailError) {
      setError(emailError);
      return;
    }

    setLoading(true);

    if (DEMO_MODE) {
      await demoDelay(DEMO_UPLOAD_DELAY_MS);
      setSuccess(DEMO_SUCCESS_MESSAGE);
      setFile(null);
      resetSignerEmails();
      setDocumentType(DEFAULT_DOCUMENT_TYPE);
      setSigningMode(DEFAULT_SIGNING_MODE);
      (event.target as HTMLFormElement).reset();
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("signerEmails", signerEmails);
    formData.append("documentType", documentType);
    formData.append("signingMode", signingMode);

    try {
      const response = await fetch("/api/contracts/upload", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Upload failed.");
      }

      setSuccess(data.message);
      setFile(null);
      resetSignerEmails();
      setDocumentType(DEFAULT_DOCUMENT_TYPE);
      setSigningMode(DEFAULT_SIGNING_MODE);
      (event.target as HTMLFormElement).reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout title="Upload Contracts">
      <Card className="relative w-full">
        {loading ? (
          <div className="absolute inset-0 z-10 rounded-xl bg-[var(--card)]/90 p-4 backdrop-blur-[1px]">
            <FormSkeleton />
          </div>
        ) : null}
        <form
          onSubmit={handleSubmit}
          className={`w-full space-y-5 ${loading ? "pointer-events-none opacity-40" : ""}`}
        >
          <FormField label="Name" hint="PDF files only, up to 25 MB">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--card-border)] bg-[var(--input-bg)] px-5 py-6 transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]">
              <IconFile className="mb-2 h-7 w-7 text-[var(--muted)]" />
              <span className="text-xs font-medium text-slate-300">
                {file ? file.name : "Choose a PDF file"}
              </span>
              <span className="mt-1 text-[0.6875rem] text-[var(--muted)]">
                Click or drag and drop
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="sr-only"
                required
              />
            </label>
          </FormField>

          <FormField label="Signer Emails" hint="Type an email and click Add. Press Enter to add quickly.">
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setEmailInputError(null);
                }}
                onKeyDown={handleEmailInputKeyDown}
                placeholder="name@example.com"
                className={inputClassName}
              />
              <Button type="button" variant="secondary" onClick={addSignerEmail}>
                Add
              </Button>
            </div>
            {emailInputError ? (
              <p className="mt-1.5 text-[0.6875rem] text-[var(--error)]">{emailInputError}</p>
            ) : null}
            {signerEmailList.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {signerEmailList.map((email) => (
                  <li
                    key={email}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--input-border)] bg-[var(--input-bg)] py-0.5 pl-2.5 pr-1 text-xs text-[var(--foreground)]"
                  >
                    <span>{email}</span>
                    <button
                      type="button"
                      onClick={() => removeSignerEmail(email)}
                      className="rounded-full p-0.5 text-[var(--muted)] transition-colors hover:bg-[var(--error-soft)] hover:text-[var(--error)]"
                      aria-label={`Remove ${email}`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[0.6875rem] text-[var(--muted)]">No signers added yet.</p>
            )}
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Document Type">
              <Select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value as DocumentType)}
              >
                {DOCUMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField label="Signing Mode">
              <Select
                value={signingMode}
                onChange={(e) => setSigningMode(e.target.value as SigningMode)}
              >
                {SIGNING_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </Select>
            </FormField>
          </div>

          {error ? <Alert type="error" message={error} /> : null}
          {success ? <Alert type="success" message={success} /> : null}

          <div className="flex justify-end border-t border-[var(--card-border)] pt-4">
            <Button type="submit" disabled={loading} className="min-w-[160px]">
              {loading ? (
                <ButtonShimmer className="h-3.5 w-28 bg-white/25" />
              ) : (
                <>
                  <IconUpload className="h-4 w-4" />
                  Upload to SharePoint
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
}
