import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY QC-Fotos 2026 – Quality Control Bilder aus dem Warehouse',
  description: 'Sammlung von OOPBUY QC-Fotos (Quality Control). Sehen Sie echte Produktbilder aus dem Warehouse, bevor Sie bestellen.',
  alternates: {
    canonical: `${siteConfig.url}/oopbuy-qc-fotos`,
  },
};

const breadcrumbItems = [
  { name: 'QC-Fotos', url: '/oopbuy-qc-fotos' },
];

export default function QCFotosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        OOPBUY QC-Fotos 2026
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-3xl">
        Quality Control Fotos zeigen, wie Produkte tatsächlich aussehen. Durchsuchen Sie
        unsere Sammlung, um realistische Erwartungen an Ihre Bestellung zu haben.
      </p>

      <div className="prose prose-lg max-w-none mb-12">
        <h2>Was sind QC-Fotos?</h2>
        <p>
          QC-Fotos (Quality Control Fotos) sind Bilder, die OOPBUY von Ihren bestellten
          Produkten macht, nachdem diese im Warehouse angekommen sind. Diese Fotos
          ermöglichen es Ihnen, die Qualität des Produkts zu überprüfen, bevor Sie den
          internationalen Versand beauftragen.
        </p>

        <h2>Warum sind QC-Fotos wichtig?</h2>
        <ul>
          <li>Sie sehen das tatsächliche Produkt, nicht nur Verkäuferbilder</li>
          <li>Sie können Mängel oder Fehler vor dem Versand erkennen</li>
          <li>Sie können bei Problemen eine Rückgabe beantragen</li>
          <li>Sie können die Qualität mit anderen Community-Erfahrungen vergleichen</li>
        </ul>

        <h2>So prüfen Sie QC-Fotos richtig</h2>
        <div className="bg-pink-50 rounded-xl p-6 my-6">
          <ol className="space-y-4 text-blue-900">
            <li>
              <strong>1. Vergleichen Sie mit Originalbildern:</strong> Suchen Sie nach
              Bildern des Originalprodukts und vergleichen Sie Details wie Farbe, Logo-Platzierung
              und Nähte.
            </li>
            <li>
              <strong>2. Achten Sie auf offensichtliche Mängel:</strong> Flecken, Risse,
              falsche Farben oder fehlende Elemente sind Gründe für eine Rückgabe.
            </li>
            <li>
              <strong>3. Prüfen Sie Größenangaben:</strong> Wenn Maße angegeben sind,
              vergleichen Sie diese mit Ihren Erwartungen.
            </li>
            <li>
              <strong>4. Holen Sie Community-Feedback:</strong> Bei Unsicherheit können
              Sie Ihre QC-Fotos in Foren oder Discord teilen und um Meinungen bitten.
            </li>
          </ol>
        </div>
      </div>

      {/* QC Photo Categories */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <span className="text-4xl mb-4 block">👟</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Schuhe QC-Fotos</h3>
          <p className="text-gray-600 text-sm mb-4">
            Air Jordan, Nike Dunk, Yeezy und andere Sneaker mit detaillierten QC-Bildern.
          </p>
          <Link href="/spreadsheets/schuhe" className="text-pink-600 hover:underline text-sm">
            Schuhe Spreadsheet ansehen →
          </Link>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <span className="text-4xl mb-4 block">🧥</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Hoodies QC-Fotos</h3>
          <p className="text-gray-600 text-sm mb-4">
            Essentials, Nike Tech Fleece, Supreme Box Logo mit Warehouse-Fotos.
          </p>
          <Link href="/spreadsheets/hoodies" className="text-pink-600 hover:underline text-sm">
            Hoodies Spreadsheet ansehen →
          </Link>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <span className="text-4xl mb-4 block">🧥</span>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Jacken QC-Fotos</h3>
          <p className="text-gray-600 text-sm mb-4">
            North Face Nuptse, Arcteryx und andere Jacken mit Quality Control Bildern.
          </p>
          <Link href="/spreadsheets/jacken" className="text-pink-600 hover:underline text-sm">
            Jacken Spreadsheet ansehen →
          </Link>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-12">
        <h3 className="font-semibold text-yellow-900 mb-2">Tipp: Zusätzliche QC-Fotos anfordern</h3>
        <p className="text-yellow-800">
          OOPBUY bietet die Möglichkeit, zusätzliche detaillierte Fotos gegen eine kleine
          Gebühr anzufordern. Dies lohnt sich besonders bei teuren Produkten oder wenn
          Sie bestimmte Details genauer prüfen möchten.
        </p>
      </div>

      {/* CTA */}
      <div className="bg-gray-50 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Bereit für Ihre erste Bestellung?
        </h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Finden Sie das perfekte Produkt in unserem OOPBUY Spreadsheet und bestellen
          Sie noch heute. Sie erhalten QC-Fotos, bevor Ihr Paket versendet wird.
        </p>
        <Link
          href="/oopbuy-spreadsheet"
          className="inline-flex items-center px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors"
        >
          Zum OOPBUY Spreadsheet
        </Link>
      </div>
    </div>
  );
}
