import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Anleitung 2026 – Schritt für Schritt Guide für Anfänger',
  description: 'Die vollständige OOPBUY Anleitung für deutsche Käufer. Account erstellen, bestellen, QC-Fotos prüfen und Versand nach Deutschland. Mit Screenshots und Tipps.',
  alternates: {
    canonical: `${siteConfig.url}/oopbuy-anleitung`,
  },
};

const breadcrumbItems = [
  { name: 'OOPBUY Anleitung', url: '/oopbuy-anleitung' },
];

export default function AnleitungPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        OOPBUY Anleitung 2026 – Der komplette Guide
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Diese Schritt-für-Schritt Anleitung zeigt Ihnen, wie Sie OOPBUY nutzen,
        um Produkte aus China nach Deutschland zu bestellen.
      </p>

      <div className="prose prose-lg max-w-none">
        <h2 id="was-ist-oopbuy">Was ist OOPBUY?</h2>
        <p>
          OOPBUY ist ein Shopping-Agent, der als Vermittler zwischen internationalen Käufern
          und chinesischen Online-Marktplätzen wie Taobao, Weidian und 1688 fungiert. Der Service
          ermöglicht es Ihnen, Produkte zu kaufen, die normalerweise nicht direkt nach Deutschland
          versendet werden.
        </p>

        <h2 id="schritt-1">Schritt 1: OOPBUY Account erstellen</h2>
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 my-6">
          <div className="flex items-center mb-4">
            <svg className="w-8 h-8 text-yellow-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            <div>
              <span className="font-bold text-gray-900">Exklusives Angebot:</span>
              <span className="text-gray-700 ml-2">Registrieren Sie sich über unseren Link und erhalten Sie ein grosses Coupon-Paket!</span>
            </div>
          </div>
          <a
            href="https://oopbuy.com/register?inviteCode=DMP60XRTF"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all shadow-md mb-4"
          >
            Jetzt mit Bonus registrieren
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
        <div className="bg-gray-50 rounded-xl p-6 my-6">
          <ol className="space-y-4">
            <li>1. Besuchen Sie die OOPBUY Website</li>
            <li>2. Klicken Sie auf &quot;Register&quot; / &quot;Registrieren&quot;</li>
            <li>3. Geben Sie Ihre E-Mail-Adresse ein</li>
            <li>4. Wählen Sie ein sicheres Passwort</li>
            <li>5. Bestätigen Sie Ihre E-Mail-Adresse</li>
          </ol>
        </div>

        <h2 id="schritt-2">Schritt 2: Guthaben aufladen</h2>
        <p>
          Nach der Registrierung müssen Sie Ihr OOPBUY Guthaben aufladen. Die gängigsten
          Zahlungsmethoden für deutsche Nutzer sind:
        </p>
        <ul>
          <li><strong>PayPal:</strong> Schnell und sicher, empfohlen für Anfänger</li>
          <li><strong>Kreditkarte:</strong> Visa und Mastercard werden akzeptiert</li>
          <li><strong>Wise:</strong> Günstige Wechselkurse</li>
        </ul>
        <p>
          Das Guthaben wird in Yuan (CNY) angezeigt. Der aktuelle Wechselkurs liegt bei
          etwa 1 EUR = 7,5 CNY.
        </p>

        <h2 id="schritt-3">Schritt 3: Produkt aus dem Spreadsheet finden</h2>
        <p>
          Besuchen Sie unser <Link href="/oopbuy-spreadsheet" className="text-pink-600 hover:underline">OOPBUY Spreadsheet</Link> und
          suchen Sie nach dem gewünschten Produkt. Achten Sie auf:
        </p>
        <ul>
          <li>Die Qualitätsstufe (LJR, PK, M Batch, etc.)</li>
          <li>Die Verkäuferbewertung</li>
          <li>Den Preis und die verfügbaren Größen</li>
          <li>Die Community-Bewertungen</li>
        </ul>

        <h2 id="schritt-4">Schritt 4: Bestellung aufgeben</h2>
        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 my-6">
          <h3 className="font-semibold text-blue-900 mb-2">So bestellen Sie:</h3>
          <ol className="text-pink-800 space-y-2">
            <li>1. Kopieren Sie den Produktlink aus dem Spreadsheet</li>
            <li>2. Fügen Sie den Link auf OOPBUY ein</li>
            <li>3. Wählen Sie Größe, Farbe und Menge</li>
            <li>4. Fügen Sie optional Anmerkungen hinzu (z.B. &quot;No Box&quot; für günstigeren Versand)</li>
            <li>5. Bestätigen Sie die Bestellung</li>
          </ol>
        </div>

        <h2 id="schritt-5">Schritt 5: Auf Lieferung ins Warehouse warten</h2>
        <p>
          Nach der Bestellung kauft OOPBUY das Produkt beim Verkäufer und lässt es an ihr
          Warehouse in China liefern. Diese Inlandslieferung dauert in der Regel 2-5 Tage.
          Sie erhalten eine Benachrichtigung, wenn das Produkt angekommen ist.
        </p>

        <h2 id="schritt-6">Schritt 6: QC-Fotos prüfen</h2>
        <p>
          OOPBUY macht Quality Control Fotos von Ihrem Produkt. Diese zeigen das tatsächliche
          Produkt, das Sie erhalten werden. Prüfen Sie:
        </p>
        <ul>
          <li>Stimmt die Farbe?</li>
          <li>Sind offensichtliche Mängel erkennbar?</li>
          <li>Ist das richtige Modell/die richtige Größe?</li>
        </ul>
        <p>
          Bei Problemen können Sie eine Rückgabe beantragen, solange das Produkt noch im
          Warehouse ist.
        </p>

        <h2 id="schritt-7">Schritt 7: Versand nach Deutschland</h2>
        <p>
          Wenn Sie mehrere Produkte gesammelt haben, können Sie diese zusammen versenden.
          Wählen Sie eine Versandmethode:
        </p>

        <div className="grid md:grid-cols-2 gap-6 my-6 not-prose">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Express-Versand</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>DHL Express: 7-12 Tage</li>
              <li>EMS: 10-15 Tage</li>
              <li>FedEx: 7-10 Tage</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Economy-Versand</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>SAL: 20-30 Tage</li>
              <li>China Post: 25-40 Tage</li>
              <li>ePacket: 15-25 Tage</li>
            </ul>
          </div>
        </div>

        <h2 id="tipps">Tipps für Anfänger</h2>
        <div className="bg-green-50 rounded-xl p-6 my-6">
          <ul className="space-y-3 text-green-800">
            <li>✓ Starten Sie mit einer kleinen Bestellung, um den Prozess kennenzulernen</li>
            <li>✓ Sammeln Sie mehrere Produkte im Warehouse, bevor Sie versenden</li>
            <li>✓ Prüfen Sie QC-Fotos sorgfältig vor dem Versand</li>
            <li>✓ Nutzen Sie nur verifizierte Verkäufer aus dem Spreadsheet</li>
            <li>✓ Planen Sie 3-6 Wochen Gesamtzeit ein</li>
          </ul>
        </div>

        <h2 id="haeufige-fragen">Häufige Fragen</h2>

        <h3>Wie viel kostet der Versand nach Deutschland?</h3>
        <p>
          Der Versand kostet je nach Methode und Gewicht etwa ¥100-300 pro Kilogramm.
          Express-Versand ist teurer, aber schneller.
        </p>

        <h3>Muss ich Zoll bezahlen?</h3>
        <p>
          Bei Paketen nach Deutschland fällt Einfuhrumsatzsteuer (19%) an. OOPBUY kann
          den Paketwert auf Wunsch niedriger deklarieren.
        </p>

        <h3>Was passiert, wenn ein Produkt defekt ist?</h3>
        <p>
          Solange das Produkt im Warehouse ist, können Sie eine Rückgabe beantragen.
          Nach dem internationalen Versand ist eine Rückgabe nicht mehr möglich.
        </p>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        <Link
          href="/oopbuy-spreadsheet"
          className="inline-flex items-center justify-center px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors"
        >
          Zum OOPBUY Spreadsheet
        </Link>
        <Link
          href="/oopbuy-qc-fotos"
          className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
        >
          QC-Fotos ansehen
        </Link>
      </div>
    </div>
  );
}
