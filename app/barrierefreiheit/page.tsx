import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Barrierefreiheitserkl\u00e4rung",
  robots: { index: true, follow: true },
};

export default function Barrierefreiheit() {
  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 bg-[#fafafa] min-h-screen">
      <div className="w-full max-w-2xl space-y-8 text-gray-700 text-sm leading-relaxed">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-800">
          &larr; Zur&uuml;ck zur Startseite
        </Link>

        <h1 className="text-3xl font-bold text-[#1a1a2e]">Erkl&auml;rung zur Barrierefreiheit</h1>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Stand der Konformit&auml;t</h2>
          <p>
            Diese Website ist weitgehend konform mit WCAG 2.2 Level AA.
            Wir arbeiten kontinuierlich daran, die Barrierefreiheit zu verbessern.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Technische Umsetzung</h2>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Semantisches HTML5</li>
            <li>ARIA-Attribute wo notwendig</li>
            <li>Vollst&auml;ndige Tastatur-Navigation</li>
            <li>Ausreichende Farbkontraste (min. 4,5:1)</li>
            <li>Responsive Design f&uuml;r alle Bildschirmgr&ouml;&szlig;en</li>
            <li>Keine blinkenden oder sich bewegenden Inhalte</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Bekannte Einschr&auml;nkungen</h2>
          <p>
            Aktuell sind uns keine Einschr&auml;nkungen bekannt. Sollten Sie auf Barrieren sto&szlig;en,
            kontaktieren Sie uns bitte.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Feedback &amp; Kontakt</h2>
          <p>
            Wenn Sie Barrieren auf dieser Website feststellen, melden Sie diese bitte an:<br />
            <strong>hello@allystandards.com</strong>
          </p>
          <p>Wir bem&uuml;hen uns, Ihr Anliegen innerhalb von 2 Werktagen zu bearbeiten.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Durchsetzungsverfahren</h2>
          <p>
            Sollte keine zufriedenstellende L&ouml;sung gefunden werden, k&ouml;nnen Sie sich an die
            zust&auml;ndige Schlichtungsstelle wenden.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">Rechtsgrundlage</h2>
          <p>
            Diese Erkl&auml;rung wurde gem&auml;&szlig; &sect; 7 BITV 2.0 erstellt.
          </p>
        </section>

        <footer className="pt-8 border-t border-gray-200 text-xs text-gray-400">
          Stand: April 2026
        </footer>
      </div>
    </main>
  );
}
