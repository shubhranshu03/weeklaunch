"use client";

import { useEffect, useRef, useState } from "react";
import { KeyRound, Loader2, ShieldCheck } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";

// The admin area's second step: an authenticator app (Google Authenticator,
// 1Password, Authy…). "setup" adds the app once; "verify" asks for its code.
export function AdminMfa({
  mode,
  next,
}: {
  mode: "setup" | "verify";
  next: string;
}) {
  const [factorId, setFactorId] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const auth = supabaseBrowser().auth;
    (async () => {
      const { data: list, error: listError } = await auth.mfa.listFactors();
      if (listError) {
        setError("Couldn't reach the sign-in service. Reload to try again.");
        setBusy(false);
        return;
      }
      if (mode === "verify") {
        const app = list.totp[0];
        if (app) setFactorId(app.id);
        else setError("No authenticator app found. Reload the page.");
        setBusy(false);
        return;
      }
      // Clear any half-finished setup, then start a fresh one
      for (const f of list.all)
        if (f.factor_type === "totp" && f.status !== "verified")
          await auth.mfa.unenroll({ factorId: f.id });
      const { data, error: enrollError } = await auth.mfa.enroll({
        factorType: "totp",
        friendlyName: `IndieShip admin ${new Date().toISOString().slice(0, 10)}`,
      });
      if (enrollError || !data) {
        setError(
          "Couldn't start the setup. Check that authenticator apps (TOTP) are turned on in Supabase under Authentication, then reload.",
        );
        setBusy(false);
        return;
      }
      const svg = data.totp.qr_code;
      setQr(
        svg.startsWith("data:")
          ? svg
          : `data:image/svg+xml;utf-8,${encodeURIComponent(svg)}`,
      );
      setSecret(data.totp.secret);
      setFactorId(data.id);
      setBusy(false);
    })();
  }, [mode]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!factorId || !/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code from your app.");
      return;
    }
    setBusy(true);
    setError("");
    const { error: verifyError } =
      await supabaseBrowser().auth.mfa.challengeAndVerify({ factorId, code });
    if (verifyError) {
      setBusy(false);
      setCode("");
      setError("That code didn't work. Wait for a new one and try again.");
      return;
    }
    // A full load, so the server reads the upgraded session
    window.location.assign(next);
  };

  return (
    <div className="mx-auto mt-6 max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center">
      <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
        {mode === "setup" ? (
          <ShieldCheck className="size-6" />
        ) : (
          <KeyRound className="size-6" />
        )}
      </span>
      <h1 className="mt-4 text-xl font-semibold tracking-tight text-slate-900">
        {mode === "setup" ? "Protect the admin area" : "Enter your admin code"}
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        {mode === "setup"
          ? "Scan this with an authenticator app (Google Authenticator, 1Password, Authy…). You'll enter a code from it to open the admin area."
          : "Open your authenticator app and enter the 6-digit code for IndieShip. It keeps the admin area open for 12 hours."}
      </p>

      {mode === "setup" && qr && (
        <div className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- QR code from Supabase */}
          <img
            src={qr}
            alt="QR code to add IndieShip to your authenticator app"
            width={180}
            height={180}
            className="mx-auto rounded-xl border border-slate-200 bg-white p-2"
          />
          {secret && (
            <details className="mt-3 text-xs text-slate-500">
              <summary className="cursor-pointer">Can&apos;t scan it?</summary>
              <p className="mt-2">Type this key into your app instead:</p>
              <code className="mt-1 block break-all rounded-lg bg-slate-100 px-2 py-1.5 font-mono text-slate-800">
                {secret}
              </code>
            </details>
          )}
        </div>
      )}

      <form onSubmit={submit} className="mt-5 space-y-3">
        <input
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          placeholder="123456"
          aria-label="6-digit code"
          disabled={busy && !factorId}
          className="h-12 w-full rounded-xl border border-slate-200 text-center font-mono text-2xl tracking-[0.4em] text-slate-900 outline-none focus:border-brand-400"
        />
        <button
          type="submit"
          disabled={busy || !factorId}
          className="flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-60"
        >
          {busy && <Loader2 className="size-4 animate-spin" />}
          {mode === "setup" ? "Turn on and continue" : "Open admin"}
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-3 text-sm text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
