"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");
  const [error, setError] = useState("");
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!sessionId || hasStarted.current) return;
    hasStarted.current = true;

    async function verifyPayment() {
      try {
        const res = await fetch(`/api/checkout/verify?session_id=${sessionId}`);
        if (!res.ok) {
          const errData = await res.json().catch(() => null);
          throw new Error(errData?.error || "Zahlung konnte nicht verifiziert werden.");
        }
        setStatus("done");
      } catch (err: unknown) {
        console.error("Verification error:", err);
        setError(err instanceof Error ? err.message : "Ein unbekannter Fehler ist aufgetreten.");
        setStatus("error");
      }
    }

    verifyPayment();
  }, [sessionId]);

  if (!sessionId) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-700 mb-4">Fehler</h1>
        <p className="text-gray-600">Keine Sitzungs-ID gefunden. Bitte starte den Vorgang erneut.</p>
        <Link href="/" className="inline-block mt-6 px-6 py-3 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors">
          Zur&uuml;ck zur Startseite
        </Link>
      </div>
    );
  }

  return (
    <div className="text-center max-w-lg">
      {status === "loading" && (
        <>
          <div className="flex justify-center mb-6">
            <svg className="animate-spin h-10 w-10 text-[#2563eb]" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#1a1a2e] mb-2">Zahlung wird gepr&uuml;ft...</h1>
          <p className="text-gray-600">Bitte warte einen Moment.</p>
        </>
      )}

      {status === "done" && (
        <>
          <div className="flex justify-center mb-6">
            <svg className="h-16 w-16 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#1a1a2e] mb-2">Zahlung erfolgreich!</h1>
          <p className="text-gray-600 mb-2">
            Vielen Dank f&uuml;r deine Bestellung. Wir starten jetzt deinen Audit.
          </p>
          <p className="text-gray-500 text-sm mb-6">
            Du erh&auml;ltst deinen Report innerhalb von 48 Stunden per E-Mail.
            Bei Fragen: hello@allystandards.com
          </p>
          <Link href="/" className="inline-block px-6 py-3 bg-[#2563eb] text-white rounded-lg hover:bg-[#1d4ed8] transition-colors">
            Zur&uuml;ck zur Startseite
          </Link>
        </>
      )}

      {status === "error" && (
        <>
          <div className="flex justify-center mb-6">
            <svg className="h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-red-700 mb-2">Das hat leider nicht geklappt</h1>
          <p className="text-gray-600 mb-2">{error}</p>
          <p className="text-sm text-gray-500 mb-6">
            Deine Zahlung ist gesichert. Kontaktiere uns unter hello@allystandards.com.
          </p>
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 underline">
            Zur&uuml;ck zur Startseite
          </Link>
        </>
      )}
    </div>
  );
}

export default function SuccessPage() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 min-h-screen bg-[#fafafa]">
      <Suspense fallback={<div className="text-center"><p className="text-gray-600">Laden...</p></div>}>
        <SuccessContent />
      </Suspense>
    </main>
  );
}
