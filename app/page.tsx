"use client";

import { useState } from "react";
import Link from "next/link";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AllyStandards",
  url: "https://allystandards.com",
  description:
    "KI-gest\u00fctzter WCAG-Audit in 48 Stunden. BFSG-konform. Made in Germany.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: [
    {
      "@type": "Offer",
      price: "199",
      priceCurrency: "EUR",
      description: "Dokument-Audit",
    },
    {
      "@type": "Offer",
      price: "399",
      priceCurrency: "EUR",
      description: "Website-Audit",
    },
  ],
  inLanguage: "de",
};

const services = [
  {
    icon: "\ud83c\udf10",
    iconBg: "bg-accent-light",
    title: "Website-Audit",
    desc: "Komplette WCAG 2.2 Analyse inkl. Screen-Reader-Simulation, Tastatur-Navigation und KI-gest\u00fctzter Kontextanalyse.",
    tag: "Ab \u20ac399",
    tagBg: "bg-accent-light",
    tagColor: "text-accent",
  },
  {
    icon: "\ud83d\udcc4",
    iconBg: "bg-[#fef3c7]",
    title: "Dokument-Audit",
    desc: "PDF, Word, PowerPoint \u2014 auf Barrierefreiheit gepr\u00fcft. Mit Tag-Struktur-Analyse und Lesereihenfolge-Check.",
    tag: "Ab \u20ac199",
    tagBg: "bg-[#fef3c7]",
    tagColor: "text-orange",
  },
  {
    icon: "\ud83c\udfa8",
    iconBg: "bg-[#ede9fe]",
    title: "Canva-Audit",
    desc: "Als einziger Anbieter weltweit: Canva-Designs auf WCAG-Konformit\u00e4t pr\u00fcfen. F\u00fcr die 240 Millionen Canva-Nutzer.",
    tag: "Ab \u20ac199 \u00b7 Weltweit einzigartig",
    tagBg: "bg-[#ede9fe]",
    tagColor: "text-[#7c3aed]",
  },
  {
    icon: "\ud83c\udfe2",
    iconBg: "bg-green-light",
    title: "Enterprise",
    desc: "Laufendes Monitoring deiner gesamten Domain. Monatliche Reports, Trendanalyse, SLA. Pers\u00f6nliche Beratung inklusive.",
    tag: "Individuell",
    tagBg: "bg-green-light",
    tagColor: "text-green",
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Was ist der Unterschied zu kostenlosen Tools wie Lighthouse oder WAVE?",
      a: "Lighthouse und WAVE pr\u00fcfen Regeln \u2014 ob ein alt-Attribut existiert, ob der Kontrast ausreicht. Unser System versteht Kontext: Ist das Bild wirklich dekorativ oder vermittelt es Information? Sind drei identische Linktexte ein Problem? Wie erlebt ein Screen-Reader-Nutzer die Seite wirklich? Dazu liefern wir zu jedem Issue fertigen Code zum Beheben.",
    },
    {
      q: "Betrifft mich das BFSG?",
      a: "Wenn du digitale Produkte oder Dienstleistungen f\u00fcr Verbraucher anbietest \u2014 ja. Seit dem 28. Juni 2025 gilt das Barrierefreiheitsst\u00e4rkungsgesetz (BFSG) f\u00fcr Websites, Apps, E-Commerce, Online-Banking und mehr. Ausgenommen sind nur Kleinstunternehmen (unter 10 Mitarbeiter UND unter 2 Mio. \u20ac Jahresumsatz).",
    },
    {
      q: "Pr\u00fcft ihr auch Level AAA?",
      a: "Ja. Jeder Audit pr\u00fcft WCAG 2.2 auf allen drei Levels: A, AA und AAA. Im Report ist klar markiert, welche Issues welchen Level betreffen. So siehst du nicht nur, was gesetzlich gefordert ist, sondern auch, wo du dar\u00fcber hinaus verbessern kannst.",
    },
    {
      q: "Werden unsere Daten in der EU verarbeitet?",
      a: "Ja. AllyStandards ist ein deutsches Unternehmen. Alle Daten werden DSGVO-konform in der EU verarbeitet. Kein Transfer in die USA, kein Drittland. Das spart dir die Datenschutz-Folgenabsch\u00e4tzung, die bei US-Tools wie Level Access oder Deque f\u00e4llig wird (gesch\u00e4tzte Kosten: \u20ac23.000-63.000).",
    },
    {
      q: "Was bekomme ich genau?",
      a: "Einen interaktiven HTML-Report mit: Compliance-Score, annotierte Screenshots, Screen-Reader-Simulation (\u201eSo h\u00f6rt ein blinder Nutzer deine Seite\u201c), Kontrastanalyse, Tastatur-Navigation, BFSG/BITV 2.0 Bewertung und \u2014 das Wichtigste \u2014 fertigen Code-Fixes f\u00fcr jedes gefundene Issue. Den Report kannst du direkt an dein Entwicklungsteam weiterleiten.",
    },
  ];

  return (
    <main className="flex-1 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/92 backdrop-blur-[20px] border-b border-border px-8">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between h-[60px]">
          <Link href="/" className="font-extrabold text-[1.1rem] text-text no-underline">
            <span className="text-accent">ally</span>standards
          </Link>
          <ul className="hidden md:flex gap-8 list-none items-center">
            <li><a href="#so-gehts" className="text-text-muted no-underline text-[0.88rem] font-medium hover:text-accent transition-colors">So gehts</a></li>
            <li><a href="#leistungen" className="text-text-muted no-underline text-[0.88rem] font-medium hover:text-accent transition-colors">Leistungen</a></li>
            <li><a href="#preise" className="text-text-muted no-underline text-[0.88rem] font-medium hover:text-accent transition-colors">Preise</a></li>
            <li><a href="#faq" className="text-text-muted no-underline text-[0.88rem] font-medium hover:text-accent transition-colors">FAQ</a></li>
            <li>
              <a href="#start" className="bg-accent text-white px-5 py-2 rounded-lg font-semibold text-[0.85rem] hover:bg-accent-dark transition-colors">
                Audit starten
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <header className="pt-40 pb-24 px-8 text-center bg-gradient-to-b from-[#f0f4ff] to-bg">
        <div className="max-w-[800px] mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-light text-green px-4 py-1.5 rounded-[20px] text-[0.78rem] font-semibold mb-6">
            BFSG seit Juni 2025 in Kraft
          </div>
          <h1 className="text-[3.2rem] font-black tracking-tight leading-[1.15] mb-5 text-text max-md:text-[2.2rem]">
            Ist deine Website{" "}
            <span className="bg-gradient-to-br from-accent to-[#7c3aed] bg-clip-text text-transparent">
              barrierefrei?
            </span>
          </h1>
          <p className="text-[1.2rem] text-text-muted max-w-[600px] mx-auto mb-10 leading-relaxed max-md:text-base">
            KI-gest&uuml;tzter WCAG-Audit in 48 Stunden. Nicht nur Regeln checken &mdash; verstehen, was echte Nutzer erleben. BFSG-konform. Made in Germany.
          </p>
          <div className="flex gap-4 justify-center flex-wrap mb-12">
            <a
              href="#start"
              className="px-8 py-3.5 rounded-[10px] text-[0.95rem] font-semibold bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:bg-accent-dark hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              Audit starten &mdash; ab &euro;199
            </a>
            <a
              href="#so-gehts"
              className="px-8 py-3.5 rounded-[10px] text-[0.95rem] font-semibold bg-white text-text border border-border hover:border-accent hover:text-accent transition-all inline-flex items-center gap-2"
            >
              So funktioniert es
            </a>
          </div>
          <div className="flex gap-10 justify-center items-center flex-wrap text-[0.78rem] text-text-muted max-md:gap-6">
            <span>WCAG 2.2 AAA</span>
            <span>BITV 2.0</span>
            <span>EN 301 549</span>
            <span>DSGVO-konform</span>
            <span>48h Lieferzeit</span>
          </div>
        </div>
      </header>

      {/* HOW IT WORKS */}
      <section id="so-gehts" className="max-w-[1200px] mx-auto py-20 px-8">
        <div className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-accent mb-3">
          So funktioniert es
        </div>
        <h2 className="text-[2.2rem] font-extrabold tracking-tight mb-3">Drei Schritte zum Audit</h2>
        <p className="text-text-muted text-[1.05rem] max-w-[600px]">
          Kein Vertriebsgespr&auml;ch. Kein Onboarding. Ergebnis in 48 Stunden.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { num: "1", title: "URL eingeben", desc: "Sag uns, welche Website, welches Dokument oder welches Canva-Design du pr\u00fcfen lassen willst." },
            { num: "2", title: "KI-Audit l\u00e4uft", desc: "Unser System scannt automatisch gegen WCAG 2.2 (A bis AAA), BITV 2.0 und EN 301 549. Nicht nur Regeln \u2014 Kontextanalyse." },
            { num: "3", title: "Report mit Fix-Code", desc: "Du bekommst den Report per Mail: Jedes Issue mit Severity, Screenshot, Erkl\u00e4rung und fertigem Code zum Beheben." },
          ].map((step) => (
            <div
              key={step.num}
              className="bg-card-bg border border-border rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all"
            >
              <div className="w-10 h-10 rounded-[10px] bg-accent-light text-accent flex items-center justify-center font-extrabold text-base mb-5">
                {step.num}
              </div>
              <h3 className="text-[1.1rem] font-bold mb-2">{step.title}</h3>
              <p className="text-[0.9rem] text-text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE AUDIT */}
      <section id="leistungen" className="max-w-[1200px] mx-auto py-20 px-8">
        <div className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-accent mb-3">
          Was wir pr&uuml;fen
        </div>
        <h2 className="text-[2.2rem] font-extrabold tracking-tight mb-3">Mehr als nur Websites</h2>
        <p className="text-text-muted text-[1.05rem] max-w-[600px]">
          Barrierefreiheit betrifft alles, was digital ist.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-card-bg border border-border rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)] transition-all flex gap-5"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-[1.4rem] shrink-0 ${s.iconBg}`}>
                {s.icon}
              </div>
              <div>
                <h3 className="text-base font-bold mb-1">{s.title}</h3>
                <p className="text-[0.85rem] text-text-muted">{s.desc}</p>
                <span className={`inline-block text-[0.68rem] font-bold uppercase tracking-[0.08em] px-2 py-0.5 rounded mt-2 ${s.tagBg} ${s.tagColor}`}>
                  {s.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="max-w-[1200px] mx-auto py-20 px-8">
        <div className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-accent mb-3">
          Der Unterschied
        </div>
        <h2 className="text-[2.2rem] font-extrabold tracking-tight mb-3">Warum nicht einfach Lighthouse?</h2>
        <p className="text-text-muted text-[1.05rem] max-w-[600px]">
          Kostenlose Tools finden 30-40% der Issues. Wir finden den Rest.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-card-bg border border-border rounded-2xl p-8">
            <h3 className="text-base font-bold mb-4 flex items-center gap-2">
              <span className="text-[1.2rem]">&#x1F527;</span> Regelbasierte Tools
            </h3>
            <ul className="space-y-2">
              {[
                "Pr\u00fcfen ob alt-Attribut existiert \u2014 nicht ob es sinnvoll ist",
                "Z\u00e4hlen identische Linktexte nicht als Problem",
                "Kennen WCAG 2.2 Kriterien oft noch nicht",
                "Verstehen keinen Kontext",
                "Liefern Fehlerlisten ohne L\u00f6sungen",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.88rem] text-text-muted">
                  <span className="text-red font-bold shrink-0">&#x2717;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card-bg border-2 border-accent rounded-2xl p-8">
            <h3 className="text-base font-bold mb-4 flex items-center gap-2">
              <span className="text-[1.2rem]">&#x2B21;</span> AllyStandards
            </h3>
            <ul className="space-y-2">
              {[
                "KI versteht ob ein Bild dekorativ ist oder Information vermittelt",
                'Erkennt 3\u00d7 "Mehr erfahren" als Problem f\u00fcr Screen-Reader',
                "Alle 9 neuen WCAG 2.2 Kriterien ab Tag 1",
                'Screen-Reader-Simulation: "So h\u00f6rt ein blinder Nutzer deine Seite"',
                "Fertiger Fix-Code zu jedem Issue",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.88rem] text-text-muted">
                  <span className="text-green font-bold shrink-0">&#x2713;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BFSG Urgency */}
        <div className="bg-gradient-to-br from-[#fef2f2] to-[#fff1f2] border border-[#fecaca] rounded-2xl p-10 mt-12 text-center">
          <h3 className="text-[1.3rem] font-extrabold text-red mb-3">
            BFSG ist seit dem 28. Juni 2025 in Kraft
          </h3>
          <p className="text-[0.95rem] text-[#991b1b] max-w-[700px] mx-auto">
            Das Barrierefreiheitsst&auml;rkungsgesetz betrifft alle digitalen Produkte und Dienstleistungen im B2C-Bereich. Bu&szlig;gelder bis &euro;100.000 pro Versto&szlig;. 94,8% aller Websites haben WCAG-Fehler.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section id="preise" className="bg-bg-dark text-white py-20 px-8 mt-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#60a5fa] mb-3">
            Transparente Preise
          </div>
          <h2 className="text-[2.2rem] font-extrabold tracking-tight text-white mb-3">
            Kein Vertriebsgespr&auml;ch n&ouml;tig
          </h2>
          <p className="text-[#94a3b8] text-[1.05rem]">
            Wir sind der einzige Anbieter mit &ouml;ffentlichen Preisen. Was du siehst, zahlst du.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {/* Dokument-Audit */}
            <div className="bg-white/5 border border-white/10 rounded-2xl px-8 py-10 hover:border-[rgba(96,165,250,0.3)] hover:bg-white/8 transition-all">
              <div className="text-[0.82rem] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] mb-4">
                Dokument-Audit
              </div>
              <div className="text-[2.5rem] font-black mb-1">
                &euro;199 <span className="text-base font-normal text-[#94a3b8]">einmalig</span>
              </div>
              <div className="text-[0.85rem] text-[#94a3b8] mb-6">Ein Dokument, vollst&auml;ndig gepr&uuml;ft</div>
              <ul className="space-y-2 mb-8">
                {["PDF, Word oder PowerPoint", "WCAG 2.2 AA Konformit\u00e4tspr\u00fcfung", "Tag-Struktur & Lesereihenfolge", "Detaillierter Report mit Fixes", "48 Stunden Lieferzeit"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[0.85rem] text-[#cbd5e1]">
                    <span className="text-[#60a5fa] font-bold">&#x2713;</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#start"
                className="block w-full py-3 rounded-[10px] text-center font-semibold text-[0.9rem] bg-white/8 text-white border border-white/15 hover:bg-white/12 transition-all"
              >
                Audit starten
              </a>
            </div>

            {/* Website-Audit (Featured) */}
            <div className="relative bg-[rgba(37,99,235,0.08)] border border-accent rounded-2xl px-8 py-10 hover:bg-[rgba(37,99,235,0.12)] transition-all">
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-white px-3.5 py-0.5 rounded-[20px] text-[0.72rem] font-bold">
                Beliebt
              </div>
              <div className="text-[0.82rem] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] mb-4">
                Website-Audit
              </div>
              <div className="text-[2.5rem] font-black mb-1">
                &euro;399 <span className="text-base font-normal text-[#94a3b8]">einmalig</span>
              </div>
              <div className="text-[0.85rem] text-[#94a3b8] mb-6">Bis zu 5 Seiten, KI-Analyse inklusive</div>
              <ul className="space-y-2 mb-8">
                {["WCAG 2.2 A + AA + AAA", "Screen-Reader-Simulation", "Kontrast- & Tastatur-Analyse", "KI-Kontextanalyse", "Fix-Code f\u00fcr alle Issues", "BFSG / BITV 2.0 Bewertung"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[0.85rem] text-[#cbd5e1]">
                    <span className="text-[#60a5fa] font-bold">&#x2713;</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="#start"
                className="block w-full py-3 rounded-[10px] text-center font-semibold text-[0.9rem] bg-accent text-white hover:bg-[#3b82f6] transition-all"
              >
                Audit starten
              </a>
            </div>

            {/* Enterprise */}
            <div className="bg-white/5 border border-white/10 rounded-2xl px-8 py-10 hover:border-[rgba(96,165,250,0.3)] hover:bg-white/8 transition-all">
              <div className="text-[0.82rem] font-semibold text-[#94a3b8] uppercase tracking-[0.08em] mb-4">
                Enterprise
              </div>
              <div className="text-[2.5rem] font-black mb-1">Individuell</div>
              <div className="text-[0.85rem] text-[#94a3b8] mb-6">Gesamte Domain, laufend &uuml;berwacht</div>
              <ul className="space-y-2 mb-8">
                {["Alle Seiten einer Domain", "Monatliches Monitoring", "Trend-Reports & Dashboards", "Pers\u00f6nliche Beratung", "SLA & Priorisierung", "White-Label Option"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[0.85rem] text-[#cbd5e1]">
                    <span className="text-[#60a5fa] font-bold">&#x2713;</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:hello@allystandards.com"
                className="block w-full py-3 rounded-[10px] text-center font-semibold text-[0.9rem] bg-white/8 text-white border border-white/15 hover:bg-white/12 transition-all"
              >
                Kontakt aufnehmen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-[1200px] mx-auto py-20 px-8">
        <div className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-accent mb-3">
          FAQ
        </div>
        <h2 className="text-[2.2rem] font-extrabold tracking-tight mb-3">H&auml;ufige Fragen</h2>

        <div className="mt-8 max-w-[800px]">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border py-5">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex justify-between items-center text-left font-bold text-base cursor-pointer bg-transparent border-none p-0"
              >
                {faq.q}
                <span
                  className={`text-[1.3rem] text-text-muted font-light transition-transform ${openFaq === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              {openFaq === i && (
                <p className="text-[0.9rem] text-text-muted mt-3 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="start" className="text-center py-20 px-8 bg-gradient-to-b from-bg to-[#f0f4ff]">
        <h2 className="text-[2.2rem] font-extrabold tracking-tight mb-4">Bereit?</h2>
        <p className="text-[1.05rem] text-text-muted mb-8 max-w-[500px] mx-auto">
          Finde in 48 Stunden heraus, ob deine Website barrierefrei ist. Ab &euro;199.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="mailto:hello@allystandards.com?subject=Audit-Anfrage"
            className="px-8 py-3.5 rounded-[10px] text-[0.95rem] font-semibold bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] hover:bg-accent-dark hover:shadow-[0_6px_20px_rgba(37,99,235,0.35)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
          >
            Audit anfragen
          </a>
        </div>
        <p className="text-[0.82rem] text-text-muted mt-4">
          Oder schreib uns direkt: hello@allystandards.com
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-12 px-8 text-center text-text-muted text-[0.82rem]">
        <div className="flex gap-8 justify-center mb-4">
          <Link href="/impressum" className="text-text-muted no-underline hover:text-accent">Impressum</Link>
          <Link href="/datenschutz" className="text-text-muted no-underline hover:text-accent">Datenschutz</Link>
          <Link href="/agb" className="text-text-muted no-underline hover:text-accent">AGB</Link>
          <Link href="/barrierefreiheit" className="text-text-muted no-underline hover:text-accent">Barrierefreiheitserkl&auml;rung</Link>
        </div>
        <p>AllyStandards &mdash; KI-gest&uuml;tzte Accessibility Audits. Made in Germany.</p>
      </footer>
    </main>
  );
}
