"use client";

import { FormEvent, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { IconFile, IconUpload } from "@/components/icons";
import { Alert } from "@/components/UiStates";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, inputClassName } from "@/components/ui/FormField";
import {
  DEMO_MODE,
  DEMO_SUCCESS_MESSAGE,
  DEMO_UPLOAD_DELAY_MS,
} from "@/lib/demo-config";
import { demoDelay } from "@/lib/demo-data";
import { validateSignerEmails } from "@/lib/api-utils";

const DOCUMENT_TYPES = ["Rent Contract"];
const SIGNING_MODES = [
  { value: "Sequential", label: "One person at a time" },
  { value: "Parallel", label: "Everyone at the same time" },
];

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [signerEmails, setSignerEmails] = useState(
    DEMO_MODE ? "ahmed.khan@example.com, landlord@irc.com" : "",
  );
  const [documentType, setDocumentType] = useState("Rent Contract");
  const [signingMode, setSigningMode] = useState("Sequential");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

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
      setSignerEmails("ahmed.khan@example.com, landlord@irc.com");
      setDocumentType("Rent Contract");
      setSigningMode("Sequential");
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
      setSignerEmails("");
      setDocumentType("Rent Contract");
      setSigningMode("Sequential");
      (event.target as HTMLFormElement).reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <DashboardLayout
      title="Upload Contract"
      description="Upload your rent contract as a PDF. Signers will receive it automatically for signing."
    >
      <Card className="w-full">
        <div className="mb-6 flex items-center gap-3 border-b border-[var(--card-border)] pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <IconUpload className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Upload a New Contract
            </h3>
            <p className="text-xs text-[var(--muted)]">PDF files only, up to 25 MB</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <FormField label="PDF File">
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[var(--card-border)] bg-[var(--input-bg)] px-6 py-8 transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]">
              <IconFile className="mb-2 h-8 w-8 text-[var(--muted)]" />
              <span className="text-sm font-medium text-slate-300">
                {file ? file.name : "Click to choose a PDF file"}
              </span>
              <span className="mt-1 text-xs text-[var(--muted)]">
                or drag and drop here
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

          <FormField
            label="Signer Emails"
            hint="Separate multiple emails with commas or new lines."
          >
            <textarea
              value={signerEmails}
              onChange={(e) => setSignerEmails(e.target.value)}
              rows={3}
              placeholder="email1@example.com, email2@example.com"
              className={inputClassName}
              required
            />
          </FormField>

          <div className="grid gap-5 sm:grid-cols-2">
            <FormField label="Document Type">
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className={inputClassName}
              >
                {DOCUMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </FormField>

              <FormField label="How Should People Sign?">
              <select
                value={signingMode}
                onChange={(e) => setSigningMode(e.target.value)}
                className={inputClassName}
              >
                  {SIGNING_MODES.map((mode) => (
                    <option key={mode.value} value={mode.value}>
                      {mode.label}
                    </option>
                  ))}
              </select>
            </FormField>
          </div>

          {error ? <Alert type="error" message={error} /> : null}
          {success ? <Alert type="success" message={success} /> : null}

          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Uploading...
                </>
              ) : (
                <>
                  <IconUpload className="h-4 w-4" />
                    Submit for Signing
                </>
              )}
            </Button>
          </div>
        </form>
      </Card>
    </DashboardLayout>
  );
}
