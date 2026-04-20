import Link from 'next/link';
import { Metadata } from 'next';
import { categories, featuredItems, faqItems, author } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import TableOfContents from '@/components/ui/TableOfContents';
import { FAQJsonLd, WebPageJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Spreadsheets 2026 – Die beste OOPBUY Spreadsheet Sammlung',
  description: 'Die umfassendste OOPBUY Spreadsheet Sammlung 2026. Über 700+ verifizierte Produkte, QC-Fotos, Preisvergleiche und Anleitungen für die deutsche Community.',
  alternates: {
    canonical: siteConfig.url,
  },
};

const tocItems = [
  { id: 'was-ist-oopbuy-spreadsheet', title: 'Was ist ein OOPBUY Spreadsheet?', level: 1 },
  { id: 'vorteile-oopbuy-spreadsheet', title: 'Vorteile des OOPBUY Spreadsheets', level: 1 },
  { id: 'kategorien', title: 'Spreadsheet Kategorien', level: 1 },
  { id: 'beliebte-produkte', title: 'Beliebte Produkte 2026', level: 1 },
  { id: 'wie-benutzt-man-oopbuy', title: 'Wie benutzt man OOPBUY?', level: 1 },
  { id: 'schritt-fuer-schritt', title: 'Schritt-für-Schritt Anleitung', level: 2 },
  { id: 'qualitaetsstufen', title: 'Qualitätsstufen erklärt', level: 1 },
  { id: 'versand-optionen', title: 'Versand nach Deutschland', level: 1 },
  { id: 'kosten-uebersicht', title: 'Kosten und Gebühren', level: 1 },
  { id: 'tipps-anfaenger', title: 'Tipps für Anfänger', level: 1 },
  { id: 'haeufige-fehler', title: 'Häufige Fehler vermeiden', level: 1 },
  { id: 'faq', title: 'Häufig gestellte Fragen', level: 1 },
  { id: 'fazit', title: 'Fazit', level: 1 },
];

export default function HomePage() {
  return (
    <>
      <FAQJsonLd items={faqItems} />
      <WebPageJsonLd
        title="OOPBUY Spreadsheets 2026 – Die beste OOPBUY Spreadsheet Sammlung"
        description="Die umfassendste OOPBUY Spreadsheet Sammlung für Deutschland"
        url="/"
        dateModified="2026-01-06"
      />
      <ItemListJsonLd items={featuredItems} name="OOPBUY Spreadsheet Featured Products" />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-600 via-pink-700 to-indigo-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              OOPBUY Spreadsheets 2026 – Die beste OOPBUY Spreadsheet Sammlung
            </h1>
            <p className="mt-6 text-xl text-pink-100 max-w-3xl mx-auto">
              Die umfassendste Sammlung verifizierter Produktlinks für OOPBUY. Über 700+ Produkte mit QC-Fotos,
              Preisvergleichen und aktualisierten Links für die deutschsprachige Community.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/oopbuy-spreadsheet"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-white text-pink-600 hover:bg-pink-50 transition-colors shadow-lg"
              >
                Zum OOPBUY Spreadsheet
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/oopbuy-anleitung"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-pink-500 text-white hover:bg-pink-400 transition-colors"
              >
                Anleitung lesen
              </Link>
              <a
                href="https://oopbuy.com/register?inviteCode=DMP60XRTF"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:from-yellow-500 hover:to-orange-600 transition-all shadow-lg animate-pulse-subtle"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
                Gratis Coupons sichern
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-pink-600">700+</div>
              <div className="text-sm text-gray-600 mt-1">Verifizierte Produkte</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-600">50+</div>
              <div className="text-sm text-gray-600 mt-1">Geprüfte Verkäufer</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-600">5.000+</div>
              <div className="text-sm text-gray-600 mt-1">Zufriedene Nutzer</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-600">Täglich</div>
              <div className="text-sm text-gray-600 mt-1">Aktualisiert</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content with TOC */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Sidebar TOC */}
          <aside className="hidden lg:block lg:col-span-1">
            <TableOfContents items={tocItems} />
          </aside>

          {/* Main Content */}
          <article className="lg:col-span-3 prose prose-lg max-w-none">
            {/* Was ist OOPBUY Spreadsheet */}
            <section id="was-ist-oopbuy-spreadsheet" className="scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Was ist ein OOPBUY Spreadsheet?</h2>
              <p className="text-gray-700 leading-relaxed">
                Ein <strong>OOPBUY Spreadsheet</strong> ist eine sorgfältig kuratierte Sammlung von Produktlinks, die über den OOPBUY Shopping-Agent gekauft werden können. Diese Spreadsheets werden von erfahrenen Mitgliedern der Community erstellt und gepflegt, um anderen Käufern die Suche nach qualitativ hochwertigen Produkten zu erleichtern.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                OOPBUY fungiert als Vermittler zwischen internationalen Käufern und chinesischen Online-Marktplätzen wie Taobao, Weidian und 1688. Da diese Plattformen oft nur auf Chinesisch verfügbar sind und keine internationalen Zahlungsmethoden akzeptieren, bietet OOPBUY eine Brücke für Käufer aus Deutschland, Österreich und der Schweiz.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Das <strong>OOPBUY Spreadsheet</strong> enthält verifizierte Links zu Produkten, die von der Community getestet wurden. Jeder Eintrag enthält wichtige Informationen wie Preis, Qualitätsstufe, Verkäuferbewertung und oft auch QC-Fotos (Quality Control Fotos), die zeigen, wie das tatsächliche Produkt aussieht.
              </p>

              <div className="bg-pink-50 border-l-4 border-pink-500 p-6 my-8 rounded-r-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Warum ist das OOPBUY Spreadsheet wichtig?</h3>
                <p className="text-pink-800">
                  Ohne ein zuverlässiges Spreadsheet müssten Käufer stundenlang auf chinesischen Plattformen suchen, oft ohne die Sprache zu verstehen. Das OOPBUY Spreadsheet spart Zeit, reduziert das Risiko von Fehlkäufen und bietet Zugang zu den besten Produkten, die bereits von anderen getestet wurden.
                </p>
              </div>
            </section>

            {/* Vorteile */}
            <section id="vorteile-oopbuy-spreadsheet" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Vorteile des OOPBUY Spreadsheets</h2>
              <p className="text-gray-700 leading-relaxed">
                Die Nutzung eines <strong>OOPBUY Spreadsheets</strong> bietet zahlreiche Vorteile gegenüber der eigenständigen Suche auf chinesischen Marktplätzen. Hier sind die wichtigsten Gründe, warum immer mehr deutsche Käufer auf unsere Spreadsheet-Sammlung setzen:
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Verifizierte Qualität</h3>
                  <p className="text-gray-600 text-sm">Alle Produkte wurden von Community-Mitgliedern getestet und mit QC-Fotos dokumentiert.</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Zeitersparnis</h3>
                  <p className="text-gray-600 text-sm">Keine stundenlange Suche mehr. Finde sofort die besten Produkte in jeder Kategorie.</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Preistransparenz</h3>
                  <p className="text-gray-600 text-sm">Vergleiche Preise verschiedener Verkäufer und finde das beste Preis-Leistungs-Verhältnis.</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Regelmäßige Updates</h3>
                  <p className="text-gray-600 text-sm">Unser Spreadsheet wird täglich aktualisiert. Veraltete Links werden entfernt, neue Finds hinzugefügt.</p>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                Zusätzlich zu diesen Hauptvorteilen bietet das <strong>OOPBUY Spreadsheet</strong> auch Zugang zu exklusiven Rabattcodes, Verkäuferempfehlungen und einer aktiven Community, die bei Fragen hilft. Deutsche Nutzer profitieren besonders von unseren deutschsprachigen Anleitungen und dem lokalen Support.
              </p>
            </section>

            {/* Kategorien */}
            <section id="kategorien" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Spreadsheet Kategorien</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Unser <strong>OOPBUY Spreadsheet</strong> ist in übersichtliche Kategorien unterteilt, damit Sie schnell die gewünschten Produkte finden. Jede Kategorie wird von spezialisierten Team-Mitgliedern gepflegt und regelmäßig mit neuen Finds aktualisiert.
              </p>

              <div className="grid md:grid-cols-3 gap-6 not-prose">
                {categories.slice(0, 5).map((category) => (
                  <Link
                    key={category.id}
                    href={`/spreadsheets/${category.slug}`}
                    className="group block bg-white rounded-xl border border-gray-200 p-6 hover:border-pink-500 hover:shadow-lg transition-all"
                  >
                    <span className="text-4xl">{category.icon}</span>
                    <h3 className="text-xl font-semibold text-gray-900 mt-4 group-hover:text-pink-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm mt-2">{category.description}</p>
                    <div className="mt-4 flex items-center text-sm text-pink-600">
                      <span>{category.itemCount} Produkte</span>
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mt-8">
                Neben diesen Hauptkategorien bieten wir auch spezialisierte Listen für bestimmte Marken und Produkttypen an. Das <strong>OOPBUY Spreadsheet für Schuhe</strong> ist besonders beliebt und enthält Sneaker von Nike, Adidas, Jordan und vielen anderen Marken in verschiedenen Qualitätsstufen.
              </p>
            </section>

            {/* Beliebte Produkte */}
            <section id="beliebte-produkte" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Beliebte Produkte im OOPBUY Spreadsheet 2026</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Hier finden Sie eine Auswahl der beliebtesten Produkte aus unserem <strong>OOPBUY Spreadsheet</strong>. Diese Items wurden am häufigsten gekauft und haben die besten Bewertungen von der Community erhalten.
              </p>

              <div className="not-prose">
                <SpreadsheetTable items={featuredItems} showFilters={false} />
              </div>

              <p className="text-gray-700 leading-relaxed mt-8">
                Diese Produkte repräsentieren nur einen kleinen Teil unseres gesamten <strong>OOPBUY Spreadsheets</strong>. Für die vollständige Liste mit über 700 Produkten besuchen Sie unsere Kategorie-Seiten oder nutzen Sie die Suchfunktion.
              </p>
            </section>

            {/* Wie benutzt man OOPBUY */}
            <section id="wie-benutzt-man-oopbuy" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Wie benutzt man OOPBUY?</h2>
              <p className="text-gray-700 leading-relaxed">
                OOPBUY ist ein Shopping-Agent, der es internationalen Käufern ermöglicht, auf chinesischen Marktplätzen einzukaufen. Der Service ist besonders für deutsche Nutzer attraktiv, da er eine einfache Möglichkeit bietet, Produkte zu bestellen, die sonst nicht nach Europa versendet werden.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Der Prozess ist einfacher als viele denken. Mit unserem <strong>OOPBUY Spreadsheet</strong> haben Sie bereits den schwierigsten Teil erledigt – das Finden von vertrauenswürdigen Produkten und Verkäufern. Hier ist eine Übersicht des gesamten Ablaufs:
              </p>

              <div className="bg-gray-50 rounded-xl p-6 my-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Der OOPBUY Prozess im Überblick:</h3>
                <ol className="space-y-4">
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">1</span>
                    <div>
                      <strong className="text-gray-900">Produkt im Spreadsheet finden</strong>
                      <p className="text-gray-600 text-sm mt-1">Durchsuchen Sie unser OOPBUY Spreadsheet und wählen Sie das gewünschte Produkt.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">2</span>
                    <div>
                      <strong className="text-gray-900">Link bei OOPBUY einfügen</strong>
                      <p className="text-gray-600 text-sm mt-1">Kopieren Sie den Produktlink und fügen Sie ihn auf der OOPBUY Website ein.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">3</span>
                    <div>
                      <strong className="text-gray-900">Bestellung aufgeben</strong>
                      <p className="text-gray-600 text-sm mt-1">Wählen Sie Größe, Farbe und Menge. Bezahlen Sie mit PayPal oder Kreditkarte.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">4</span>
                    <div>
                      <strong className="text-gray-900">QC-Fotos erhalten</strong>
                      <p className="text-gray-600 text-sm mt-1">OOPBUY sendet Ihnen Fotos des Produkts zur Qualitätskontrolle.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="flex-shrink-0 w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">5</span>
                    <div>
                      <strong className="text-gray-900">Versand auswählen und abschicken</strong>
                      <p className="text-gray-600 text-sm mt-1">Wählen Sie eine Versandmethode und lassen Sie das Paket nach Deutschland senden.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </section>

            {/* Schritt-für-Schritt */}
            <section id="schritt-fuer-schritt" className="scroll-mt-24 mt-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Schritt-für-Schritt Anleitung</h3>
              <p className="text-gray-700 leading-relaxed">
                Für eine detaillierte Anleitung mit Screenshots und Video-Tutorials besuchen Sie unsere <Link href="/oopbuy-anleitung" className="text-pink-600 hover:underline">OOPBUY Anleitung</Link>. Hier fassen wir die wichtigsten Schritte zusammen:
              </p>

              <div className="mt-6 space-y-6">
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 1: OOPBUY Account erstellen</h4>
                  <p className="text-gray-600 mt-2">Registrieren Sie sich auf OOPBUY.com mit Ihrer E-Mail-Adresse. Die Verifizierung dauert nur wenige Minuten. Achten Sie darauf, eine gültige E-Mail zu verwenden, da Sie dort wichtige Benachrichtigungen erhalten.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 2: Guthaben aufladen</h4>
                  <p className="text-gray-600 mt-2">Laden Sie Ihr OOPBUY Guthaben auf. PayPal ist für deutsche Nutzer am einfachsten. Das Guthaben wird in Yuan (CNY) angezeigt. Rechnen Sie mit etwa 1 EUR = 7,5 CNY.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 3: Produkt aus dem Spreadsheet auswählen</h4>
                  <p className="text-gray-600 mt-2">Wählen Sie ein Produkt aus unserem OOPBUY Spreadsheet. Achten Sie auf die Qualitätsstufe und lesen Sie die Community-Bewertungen. Kopieren Sie den Produktlink.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 4: Bestellung bei OOPBUY aufgeben</h4>
                  <p className="text-gray-600 mt-2">Fügen Sie den Link auf OOPBUY ein. Das System erkennt automatisch das Produkt. Wählen Sie Größe und Farbe, fügen Sie ggf. Anmerkungen hinzu.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 5: Auf Lieferung ins Warehouse warten</h4>
                  <p className="text-gray-600 mt-2">Der Verkäufer sendet das Produkt an das OOPBUY Warehouse. Dies dauert in der Regel 2-5 Tage. Sie werden per E-Mail benachrichtigt, wenn das Produkt angekommen ist.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 6: QC-Fotos prüfen</h4>
                  <p className="text-gray-600 mt-2">OOPBUY macht Fotos von Ihrem Produkt. Prüfen Sie diese sorgfältig. Bei Mängeln können Sie eine Rückgabe beantragen. Wenn alles in Ordnung ist, geben Sie das Produkt für den Versand frei.</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-6">
                  <h4 className="font-semibold text-gray-900">Schritt 7: Versand nach Deutschland</h4>
                  <p className="text-gray-600 mt-2">Wählen Sie eine Versandmethode (EMS, DHL, etc.). Das Paket wird verpackt und nach Deutschland gesendet. Tracking-Informationen werden bereitgestellt.</p>
                </div>
              </div>
            </section>

            {/* Qualitätsstufen */}
            <section id="qualitaetsstufen" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Qualitätsstufen im OOPBUY Spreadsheet erklärt</h2>
              <p className="text-gray-700 leading-relaxed">
                Im <strong>OOPBUY Spreadsheet</strong> finden Sie verschiedene Qualitätsstufen, die als Batches bezeichnet werden. Das Verständnis dieser Stufen ist entscheidend für eine informierte Kaufentscheidung. Hier ist eine Übersicht der gängigsten Qualitätsstufen:
              </p>

              <div className="overflow-x-auto my-8 not-prose">
                <table className="min-w-full divide-y divide-gray-200 border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Qualitätsstufe</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Beschreibung</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Preisbereich</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Empfehlung</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">LJR Batch</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Höchste Qualität, fast identisch mit Original</td>
                      <td className="px-6 py-4 text-sm text-gray-600">¥400-600</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Sehr empfohlen</span></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">PK Batch</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Sehr hohe Qualität, minimale Unterschiede</td>
                      <td className="px-6 py-4 text-sm text-gray-600">¥350-500</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Empfohlen</span></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">M Batch</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Hervorragend für Nike Dunks, beste Preis-Leistung</td>
                      <td className="px-6 py-4 text-sm text-gray-600">¥280-350</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded">Top Preis-Leistung</span></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">OG Batch</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Gute Qualität, bewährte Wahl</td>
                      <td className="px-6 py-4 text-sm text-gray-600">¥300-400</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded">Solide Wahl</span></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">Budget</td>
                      <td className="px-6 py-4 text-sm text-gray-600">Günstig, sichtbare Unterschiede möglich</td>
                      <td className="px-6 py-4 text-sm text-gray-600">¥100-200</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Für Einsteiger</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 leading-relaxed">
                Unser <strong>OOPBUY Spreadsheet</strong> enthält Produkte aus allen Qualitätsstufen. Wir empfehlen Anfängern, mit M Batch oder Budget zu starten, um den Prozess kennenzulernen, bevor sie in höherpreisige Batches investieren.
              </p>
            </section>

            {/* Versand */}
            <section id="versand-optionen" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Versand nach Deutschland</h2>
              <p className="text-gray-700 leading-relaxed">
                Der Versand ist ein wichtiger Faktor bei der Nutzung von OOPBUY. Verschiedene Versandoptionen bieten unterschiedliche Geschwindigkeiten und Preise. Als deutscher Käufer sollten Sie auch die Zollbestimmungen beachten.
              </p>

              <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Express-Versand</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between"><span className="text-gray-600">DHL Express</span><span className="font-medium">7-12 Tage</span></li>
                    <li className="flex justify-between"><span className="text-gray-600">EMS</span><span className="font-medium">10-15 Tage</span></li>
                    <li className="flex justify-between"><span className="text-gray-600">FedEx</span><span className="font-medium">7-10 Tage</span></li>
                  </ul>
                  <p className="text-xs text-gray-500 mt-4">Schneller, aber teurer. Empfohlen für eilige Bestellungen.</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Economy-Versand</h3>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between"><span className="text-gray-600">SAL</span><span className="font-medium">20-30 Tage</span></li>
                    <li className="flex justify-between"><span className="text-gray-600">China Post</span><span className="font-medium">25-40 Tage</span></li>
                    <li className="flex justify-between"><span className="text-gray-600">ePacket</span><span className="font-medium">15-25 Tage</span></li>
                  </ul>
                  <p className="text-xs text-gray-500 mt-4">Günstiger, längere Wartezeit. Gut für geduldige Käufer.</p>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 my-8 rounded-r-lg">
                <h3 className="text-lg font-semibold text-yellow-900 mb-2">Wichtig: Zoll und Einfuhr</h3>
                <p className="text-yellow-800">
                  Bei Sendungen nach Deutschland können Zollgebühren anfallen. Pakete unter 150€ Warenwert sind in der Regel zollfrei, es fällt jedoch Einfuhrumsatzsteuer (19%) an. OOPBUY kann auf Wunsch den Paketwert niedriger deklarieren.
                </p>
              </div>
            </section>

            {/* Kosten */}
            <section id="kosten-uebersicht" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Kosten und Gebühren bei OOPBUY</h2>
              <p className="text-gray-700 leading-relaxed">
                Transparenz bei den Kosten ist wichtig. Bei der Nutzung von OOPBUY und unserem <strong>OOPBUY Spreadsheet</strong> entstehen verschiedene Kosten:
              </p>

              <ul className="my-6 space-y-4">
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mr-3 mt-0.5">1</span>
                  <div>
                    <strong className="text-gray-900">Produktpreis:</strong>
                    <span className="text-gray-600 ml-2">Der im Spreadsheet angegebene Preis in Yuan (CNY).</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mr-3 mt-0.5">2</span>
                  <div>
                    <strong className="text-gray-900">OOPBUY Servicegebühr:</strong>
                    <span className="text-gray-600 ml-2">Ca. 5% des Produktpreises.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mr-3 mt-0.5">3</span>
                  <div>
                    <strong className="text-gray-900">Inlandsversand China:</strong>
                    <span className="text-gray-600 ml-2">Meist ¥5-15 zum Warehouse (oft kostenlos).</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mr-3 mt-0.5">4</span>
                  <div>
                    <strong className="text-gray-900">Internationaler Versand:</strong>
                    <span className="text-gray-600 ml-2">Je nach Methode und Gewicht ca. ¥100-300 pro kg.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="flex-shrink-0 w-6 h-6 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mr-3 mt-0.5">5</span>
                  <div>
                    <strong className="text-gray-900">Zoll/Einfuhrumsatzsteuer:</strong>
                    <span className="text-gray-600 ml-2">19% auf den deklarierten Warenwert.</span>
                  </div>
                </li>
              </ul>

              <div className="bg-gray-50 rounded-xl p-6 my-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Beispielrechnung für einen Sneaker:</h3>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 text-gray-600">Air Jordan 1 (LJR Batch)</td>
                      <td className="py-2 text-right">¥470</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 text-gray-600">OOPBUY Servicegebühr (5%)</td>
                      <td className="py-2 text-right">¥24</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 text-gray-600">Inlandsversand China</td>
                      <td className="py-2 text-right">¥0 (kostenlos)</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2 text-gray-600">Internationaler Versand (EMS, ~1.2kg)</td>
                      <td className="py-2 text-right">¥180</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-semibold text-gray-900">Gesamt</td>
                      <td className="py-2 text-right font-semibold">¥674 (~90€)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Tipps für Anfänger */}
            <section id="tipps-anfaenger" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tipps für Anfänger</h2>
              <p className="text-gray-700 leading-relaxed">
                Der Einstieg in die Welt der OOPBUY Spreadsheets kann überwältigend sein. Hier sind unsere besten Tipps für Neueinsteiger:
              </p>

              <div className="my-8 space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-green-600 font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Klein anfangen</h3>
                    <p className="text-gray-600 mt-1">Beginnen Sie mit einer kleinen Bestellung, um den Prozess kennenzulernen. Ein Budget-Produkt oder M Batch Sneaker ist ein guter Start.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-green-600 font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">QC-Fotos genau prüfen</h3>
                    <p className="text-gray-600 mt-1">Nehmen Sie sich Zeit, die Quality Control Fotos zu überprüfen. Bei Unsicherheiten fragen Sie in der Community nach Feedback.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-green-600 font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Pakete zusammenfassen</h3>
                    <p className="text-gray-600 mt-1">Warten Sie, bis mehrere Produkte im Warehouse sind, und versenden Sie diese zusammen. Das spart erheblich Versandkosten.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-green-600 font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Verifizierte Verkäufer nutzen</h3>
                    <p className="text-gray-600 mt-1">Bleiben Sie bei den im Spreadsheet gelisteten Verkäufern. Diese wurden von der Community getestet und als zuverlässig befunden.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-green-600 font-bold">5</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Geduld haben</h3>
                    <p className="text-gray-600 mt-1">Der gesamte Prozess von Bestellung bis Lieferung dauert 3-6 Wochen. Planen Sie entsprechend und erwarten Sie keine Express-Lieferung.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Häufige Fehler */}
            <section id="haeufige-fehler" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Häufige Fehler vermeiden</h2>
              <p className="text-gray-700 leading-relaxed">
                Auch erfahrene Nutzer machen manchmal Fehler. Hier sind die häufigsten Probleme und wie Sie sie vermeiden:
              </p>

              <div className="my-8 not-prose">
                <div className="bg-red-50 rounded-xl p-6 space-y-4">
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <strong className="text-red-900">Falsche Größe bestellen</strong>
                      <p className="text-red-700 text-sm mt-1">Chinesische Größen weichen oft ab. Nutzen Sie die Größentabellen und messen Sie Ihre Füße/Körpermaße. Im Zweifel eine Nummer größer bestellen.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <strong className="text-red-900">Einzelne Produkte versenden</strong>
                      <p className="text-red-700 text-sm mt-1">Versenden Sie niemals nur ein Produkt. Sammeln Sie mehrere Artikel im Warehouse und versenden Sie diese zusammen.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <strong className="text-red-900">QC-Fotos ignorieren</strong>
                      <p className="text-red-700 text-sm mt-1">Prüfen Sie immer die QC-Fotos vor dem Versand. Nach dem internationalen Versand ist eine Rückgabe nicht mehr möglich.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <strong className="text-red-900">Nicht im Spreadsheet gelistete Verkäufer</strong>
                      <p className="text-red-700 text-sm mt-1">Kaufen Sie nur bei verifizierten Verkäufern aus dem OOPBUY Spreadsheet. Unbekannte Verkäufer können minderwertige Ware liefern.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Häufig gestellte Fragen (FAQ)</h2>
              <p className="text-gray-700 leading-relaxed mb-8">
                Hier finden Sie Antworten auf die häufigsten Fragen zum <strong>OOPBUY Spreadsheet</strong> und zur Nutzung von OOPBUY für deutsche Käufer:
              </p>

              <div className="space-y-6 not-prose">
                {faqItems.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.question}</h3>
                    <p className="text-gray-600">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Fazit */}
            <section id="fazit" className="scroll-mt-24 mt-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Fazit</h2>
              <p className="text-gray-700 leading-relaxed">
                Das <strong>OOPBUY Spreadsheet</strong> ist das unverzichtbare Werkzeug für jeden, der über OOPBUY einkaufen möchte. Mit unserer umfassenden Sammlung von über 700 verifizierten Produkten, regelmäßigen Updates und einer aktiven deutschen Community bieten wir die beste Ressource für Einsteiger und erfahrene Käufer gleichermaßen.
              </p>
              <p className="text-gray-700 leading-relaxed mt-4">
                Beginnen Sie noch heute mit dem <strong>OOPBUY Spreadsheet 2026</strong>. Durchsuchen Sie unsere Kategorien, finden Sie Ihre Wunschprodukte und erleben Sie, wie einfach der Einkauf über OOPBUY sein kann. Bei Fragen steht Ihnen unsere Community jederzeit zur Verfügung.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 not-prose">
                <Link
                  href="/oopbuy-spreadsheet"
                  className="inline-flex items-center justify-center px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors"
                >
                  Zum vollständigen Spreadsheet
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/oopbuy-anleitung"
                  className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Detaillierte Anleitung lesen
                </Link>
              </div>
            </section>

            {/* Author Section */}
            <section className="mt-16 border-t border-gray-200 pt-8">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-pink-600">{author.name.charAt(0)}</span>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Geschrieben von</div>
                  <div className="font-semibold text-gray-900">{author.name}</div>
                  <div className="text-sm text-gray-600">{author.role}</div>
                  <p className="text-sm text-gray-600 mt-2">{author.bio}</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-500">
                Zuletzt aktualisiert: 6. Januar 2026
              </div>
            </section>
          </article>
        </div>
      </div>

      {/* CTA Section */}
      <section className="bg-pink-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Bereit für Ihre erste OOPBUY Bestellung?</h2>
          <p className="text-xl text-pink-100 mb-8">
            Nutzen Sie unser OOPBUY Spreadsheet und finden Sie die besten Produkte zu den besten Preisen.
          </p>
          <Link
            href="/oopbuy-spreadsheet"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg bg-white text-pink-600 hover:bg-pink-50 transition-colors"
          >
            Jetzt Spreadsheet durchsuchen
          </Link>
        </div>
      </section>
    </>
  );
}
