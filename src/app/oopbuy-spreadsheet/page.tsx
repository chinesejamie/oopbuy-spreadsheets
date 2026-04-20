import { Metadata } from 'next';
import Link from 'next/link';
import { categories, featuredItems, schuheItems, hoodiesItems, jackenItems } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { BreadcrumbJsonLd, ItemListJsonLd, WebPageJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Spreadsheet 2026 – Vollständige Produktliste',
  description: 'Das vollständige OOPBUY Spreadsheet 2026 mit über 700 verifizierten Produkten. Schuhe, Hoodies, Jacken und mehr. Filterbar, durchsuchbar, täglich aktualisiert.',
  alternates: {
    canonical: `${siteConfig.url}/oopbuy-spreadsheet`,
  },
  openGraph: {
    title: 'OOPBUY Spreadsheet 2026 – Vollständige Produktliste',
    description: 'Über 700 verifizierte Produkte im OOPBUY Spreadsheet. Die beste Sammlung für deutsche Käufer.',
    url: `${siteConfig.url}/oopbuy-spreadsheet`,
  },
};

const allItems = [...schuheItems, ...hoodiesItems, ...jackenItems, ...featuredItems];

const breadcrumbItems = [
  { name: 'OOPBUY Spreadsheet', url: '/oopbuy-spreadsheet' },
];

export default function OopbuySpreadsheetPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        title="OOPBUY Spreadsheet 2026"
        description="Das vollständige OOPBUY Spreadsheet mit über 700 Produkten"
        url="/oopbuy-spreadsheet"
        dateModified="2026-01-06"
      />
      <ItemListJsonLd items={allItems} name="OOPBUY Spreadsheet Produktliste" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            OOPBUY Spreadsheet 2026 – Vollständige Produktliste
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Die umfassendste Sammlung verifizierter OOPBUY Produkte. Über 700 Artikel aus allen Kategorien,
            regelmäßig aktualisiert und von der Community geprüft.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-pink-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">700+</div>
            <div className="text-sm text-gray-600">Produkte</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">50+</div>
            <div className="text-sm text-gray-600">Verkäufer</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">5</div>
            <div className="text-sm text-gray-600">Kategorien</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">Täglich</div>
            <div className="text-sm text-gray-600">Aktualisiert</div>
          </div>
        </div>

        {/* Category Quick Links */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Kategorien</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/spreadsheets/${category.slug}`}
                className="flex flex-col items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-pink-500 hover:shadow-md transition-all"
              >
                <span className="text-3xl mb-2">{category.icon}</span>
                <span className="font-medium text-gray-900">{category.name}</span>
                <span className="text-sm text-gray-500">{category.itemCount} Produkte</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Main Spreadsheet Table */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Produkte im OOPBUY Spreadsheet</h2>
          <SpreadsheetTable items={allItems} showFilters={true} />
        </div>

        {/* Info Section */}
        <div className="bg-gray-50 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Über dieses OOPBUY Spreadsheet</h2>
          <div className="prose prose-gray max-w-none">
            <p>
              Dieses <strong>OOPBUY Spreadsheet</strong> wird täglich von unserem Team aktualisiert und gepflegt.
              Wir überprüfen regelmäßig alle Links auf Verfügbarkeit und entfernen Produkte, die nicht mehr erhältlich sind
              oder deren Qualität nachgelassen hat.
            </p>
            <p>
              Jedes Produkt in diesem Spreadsheet wurde von Community-Mitgliedern gekauft und getestet.
              Die Bewertungen basieren auf echten Erfahrungen und QC-Fotos. Wir empfehlen, vor dem Kauf
              immer die aktuellen QC-Fotos auf unserer <Link href="/oopbuy-qc-fotos" className="text-pink-600 hover:underline">QC-Fotos Seite</Link> zu prüfen.
            </p>
          </div>
        </div>

        {/* How to Use */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">So nutzen Sie das OOPBUY Spreadsheet</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Produkt finden</h3>
              <p className="text-gray-600 text-sm">
                Nutzen Sie die Filter und Suchfunktion, um das gewünschte Produkt zu finden.
                Sortieren Sie nach Preis, Bewertung oder Qualität.
              </p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Link kopieren</h3>
              <p className="text-gray-600 text-sm">
                Klicken Sie auf &quot;Zum Produkt&quot; und kopieren Sie den Link.
                Dieser führt direkt zum Verkäufer auf Taobao oder Weidian.
              </p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-pink-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Bei OOPBUY bestellen</h3>
              <p className="text-gray-600 text-sm">
                Fügen Sie den Link auf OOPBUY.com ein und folgen Sie dem Bestellprozess.
                Weitere Details finden Sie in unserer <Link href="/oopbuy-anleitung" className="text-pink-600 hover:underline">Anleitung</Link>.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-pink-600 rounded-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Bereit zum Bestellen?</h2>
          <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
            Wählen Sie ein Produkt aus dem OOPBUY Spreadsheet und starten Sie Ihre erste Bestellung.
            Bei Fragen hilft Ihnen unsere Anleitung weiter.
          </p>
          <Link
            href="/oopbuy-anleitung"
            className="inline-flex items-center px-6 py-3 bg-white text-pink-600 font-semibold rounded-lg hover:bg-pink-50 transition-colors"
          >
            Zur Anleitung
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}
