import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Allgemeine Gesch\u00e4ftsbedingungen",
  robots: { index: false, follow: false },
};

export default function AGB() {
  return (
    <main className="flex-1 flex flex-col items-center px-4 py-12 bg-[#fafafa] min-h-screen">
      <div className="w-full max-w-2xl space-y-8 text-gray-700 text-sm leading-relaxed">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-800">
          &larr; Zur&uuml;ck zur Startseite
        </Link>

        <h1 className="text-3xl font-bold text-[#1a1a2e]">Allgemeine Gesch&auml;ftsbedingungen</h1>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">1. Geltungsbereich</h2>
          <p>
            Diese AGB gelten f&uuml;r alle Dienstleistungen der ARQON GmbH i.G. (&bdquo;AllyStandards&ldquo;),
            Im Mediapark 5, 50670 K&ouml;ln, gegen&uuml;ber Unternehmern im Sinne von &sect; 14 BGB.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">2. Leistungsbeschreibung</h2>
          <p>
            AllyStandards erbringt Accessibility-Audits f&uuml;r digitale Inhalte (Websites, Dokumente, Designs)
            auf Basis der WCAG 2.2, BITV 2.0 und EN 301 549. Die Ergebnisse werden als Report geliefert.
            Eine Rechtsberatung ist nicht Gegenstand der Leistung.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">3. Preise und Zahlung</h2>
          <p>
            Alle Preise verstehen sich in Euro und zzgl. der gesetzlichen Umsatzsteuer.
            Die Zahlung erfolgt per Kreditkarte &uuml;ber Stripe vor Leistungsbeginn.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">4. Lieferung</h2>
          <p>
            Der Audit-Report wird innerhalb von 48 Stunden nach Zahlungseingang per E-Mail zugestellt.
            Bei Enterprise-Auftr&auml;gen gelten individuell vereinbarte Fristen.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">5. Haftung</h2>
          <p>
            Der Audit-Report stellt eine technische Analyse dar und ersetzt keine Rechtsberatung.
            AllyStandards haftet nicht f&uuml;r die vollst&auml;ndige Erkennung aller Barrierefreiheits-Issues,
            da automatisierte Tools maximal 30-50% aller Barrieren erkennen k&ouml;nnen.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-gray-800">6. Schlussbestimmungen</h2>
          <p>
            Es gilt das Recht der Bundesrepublik Deutschland. Gerichtsstand ist K&ouml;ln,
            soweit gesetzlich zul&auml;ssig.
          </p>
        </section>

        <footer className="pt-8 border-t border-gray-200 text-xs text-gray-400">
          Stand: April 2026
        </footer>
      </div>
    </main>
  );
}
