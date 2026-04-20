import { Metadata } from 'next';
import Link from 'next/link';
import { schuheItems } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { BreadcrumbJsonLd, ItemListJsonLd, WebPageJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Schuhe Spreadsheet 2026 – Sneaker, Jordan, Nike Dunk',
  description: 'Das beste OOPBUY Spreadsheet für Schuhe 2026. Air Jordan, Nike Dunk, Yeezy und mehr. LJR, PK, M Batch Qualität. Verifizierte Verkäufer und QC-Fotos.',
  alternates: {
    canonical: `${siteConfig.url}/spreadsheets/schuhe`,
  },
  openGraph: {
    title: 'OOPBUY Schuhe Spreadsheet 2026',
    description: 'Die besten Sneaker im OOPBUY Spreadsheet. Air Jordan, Nike Dunk, Yeezy mit QC-Fotos.',
    url: `${siteConfig.url}/spreadsheets/schuhe`,
  },
};

const breadcrumbItems = [
  { name: 'Spreadsheets', url: '/oopbuy-spreadsheet' },
  { name: 'Schuhe', url: '/spreadsheets/schuhe' },
];

export default function SchuhePage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        title="OOPBUY Schuhe Spreadsheet 2026"
        description="Die besten Sneaker und Schuhe im OOPBUY Spreadsheet"
        url="/spreadsheets/schuhe"
        dateModified="2026-01-06"
      />
      <ItemListJsonLd items={schuheItems} name="OOPBUY Schuhe Spreadsheet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">👟</span>
            <h1 className="text-4xl font-bold text-gray-900">
              OOPBUY Schuhe Spreadsheet 2026
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl">
            Die umfassendste Sammlung von Sneakern und Schuhen im OOPBUY Spreadsheet.
            Air Jordan, Nike Dunk, Yeezy, New Balance und mehr in allen Qualitätsstufen.
          </p>
        </div>

        {/* Popular Brands */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Beliebte Marken</h2>
          <div className="flex flex-wrap gap-3">
            {['Air Jordan', 'Nike Dunk', 'Yeezy', 'New Balance', 'Nike Air Max', 'Adidas', 'Travis Scott', 'Off-White'].map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 cursor-pointer"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Quality Tiers */}
        <div className="bg-pink-50 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Qualitätsstufen für Schuhe</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">LJR Batch</div>
              <div className="text-sm text-gray-600">Beste Qualität, ¥400-600</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">PK Batch</div>
              <div className="text-sm text-gray-600">Sehr gut, ¥350-500</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">M Batch</div>
              <div className="text-sm text-gray-600">Top für Dunks, ¥280-350</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">Budget</div>
              <div className="text-sm text-gray-600">Günstig, ¥100-200</div>
            </div>
          </div>
        </div>

        {/* Main Table */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Schuhe im OOPBUY Spreadsheet</h2>
          <SpreadsheetTable items={schuheItems} showFilters={true} />
        </div>

        {/* Size Guide */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-12">
          <h3 className="font-semibold text-yellow-900 mb-2">Größenhinweis</h3>
          <p className="text-yellow-800">
            Chinesische Schuhgrößen entsprechen in der Regel EU-Größen. Bei Nike und Jordan empfehlen wir,
            Ihre normale Größe zu bestellen. Bei Yeezy und einigen anderen Modellen kann eine halbe Größe größer sinnvoll sein.
            Prüfen Sie immer die Größentabelle des Verkäufers.
          </p>
        </div>

        {/* Related Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Weitere Kategorien</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/spreadsheets/hoodies"
              className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-pink-500 hover:shadow-md transition-all"
            >
              <span className="text-3xl mr-4">🧥</span>
              <div>
                <div className="font-semibold text-gray-900">Hoodies</div>
                <div className="text-sm text-gray-500">Essentials, Nike Tech Fleece, Supreme</div>
              </div>
            </Link>
            <Link
              href="/spreadsheets/jacken"
              className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-pink-500 hover:shadow-md transition-all"
            >
              <span className="text-3xl mr-4">🧥</span>
              <div>
                <div className="font-semibold text-gray-900">Jacken</div>
                <div className="text-sm text-gray-500">The North Face, Arcteryx, Nike ACG</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
