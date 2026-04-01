import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutzerkl\u00e4rung",
  robots: { index: false, follow: false },
};

export default function Datenschutz() {
  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 bg-[#fafafa] min-h-screen">
      <div className="w-full max-w-2xl space-y-8 text-gray-700 text-sm leading-relaxed">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-800">
          &larr; Zur&uuml;ck zur Startseite
        </Link>

        <h1 className="text-3xl font-bold text-[#1a1a2e]">Datenschutzerkl&auml;rung</h1>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">1. Verantwortlicher</h2>
          <p>
            ARQON GmbH i.G.<br />
            Nina Klee<br />
            Im Mediapark 5, 50670 K&ouml;ln<br />
            E-Mail: hello@allystandards.com
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">2. &Uuml;bersicht der Datenverarbeitungen</h2>
          <p>
            Diese Datenschutzerkl&auml;rung informiert Sie &uuml;ber die Art, den Umfang und den Zweck
            der Verarbeitung personenbezogener Daten innerhalb unseres Onlineangebotes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">3. Hosting</h2>
          <p>
            Unser Angebot wird gehostet von <strong>Vercel Inc.</strong>, 440 N Baxter St, Los Angeles, CA 90012, USA.
            Vercel verarbeitet Zugriffsdaten (IP-Adresse, Zeitpunkt des Zugriffs, abgerufene Seite) zur Bereitstellung
            der Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an sicherer Bereitstellung).
          </p>
          <p>
            Vercel ist unter dem EU-US Data Privacy Framework zertifiziert.{" "}
            <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline">
              vercel.com/legal/privacy-policy
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">4. Zahlungsabwicklung (Stripe)</h2>
          <p>
            F&uuml;r die Zahlungsabwicklung nutzen wir <strong>Stripe Payments Europe, Ltd.</strong>,
            1 Grand Canal Street Lower, Dublin 2, Irland. Bei einem Kauf werden Zahlungsdaten
            (Kreditkartendaten, E-Mail-Adresse) direkt an Stripe &uuml;bermittelt und dort verarbeitet.
            Wir selbst speichern keine Kreditkartendaten.
          </p>
          <p>
            Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragserf&uuml;llung).{" "}
            <a href="https://stripe.com/de/privacy" target="_blank" rel="noopener noreferrer" className="underline">
              Stripe Datenschutzerkl&auml;rung
            </a>
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">5. Cookies &amp; Local Storage</h2>
          <p>
            Wir verwenden keine Tracking-Cookies. Die Website nutzt ausschlie&szlig;lich
            technisch notwendige Session-Daten, die beim Schlie&szlig;en des Browsers automatisch gel&ouml;scht werden.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">6. Ihre Rechte</h2>
          <p>Sie haben jederzeit das Recht auf:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Auskunft &uuml;ber Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
            <li>L&ouml;schung Ihrer Daten (Art. 17 DSGVO)</li>
            <li>Einschr&auml;nkung der Verarbeitung (Art. 18 DSGVO)</li>
            <li>Daten&uuml;bertragbarkeit (Art. 20 DSGVO)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          </ul>
          <p>Wenden Sie sich hierzu an: hello@allystandards.com</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">7. Beschwerderecht bei einer Aufsichtsbeh&ouml;rde</h2>
          <p>
            Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten
            gegen die DSGVO verst&ouml;&szlig;t, haben Sie das Recht, sich bei einer
            Datenschutzaufsichtsbeh&ouml;rde zu beschweren.
          </p>
        </section>

        <footer className="pt-8 border-t border-gray-200 text-xs text-gray-400">
          Stand: April 2026
        </footer>
      </div>
    </main>
  );
}
