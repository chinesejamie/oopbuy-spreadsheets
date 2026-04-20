import { Metadata } from 'next';
import Link from 'next/link';
import { hoodiesItems } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { BreadcrumbJsonLd, ItemListJsonLd, WebPageJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Hoodies Spreadsheet 2026 – Essentials, Nike Tech Fleece',
  description: 'Das beste OOPBUY Spreadsheet für Hoodies 2026. Essentials, Nike Tech Fleece, Supreme Box Logo und mehr. Verifizierte Verkäufer wie GMAN und Husky.',
  alternates: {
    canonical: `${siteConfig.url}/spreadsheets/hoodies`,
  },
  openGraph: {
    title: 'OOPBUY Hoodies Spreadsheet 2026',
    description: 'Die besten Hoodies im OOPBUY Spreadsheet. Essentials, Nike Tech Fleece, Supreme.',
    url: `${siteConfig.url}/spreadsheets/hoodies`,
  },
};

const breadcrumbItems = [
  { name: 'Spreadsheets', url: '/oopbuy-spreadsheet' },
  { name: 'Hoodies', url: '/spreadsheets/hoodies' },
];

export default function HoodiesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        title="OOPBUY Hoodies Spreadsheet 2026"
        description="Die besten Hoodies und Pullover im OOPBUY Spreadsheet"
        url="/spreadsheets/hoodies"
        dateModified="2026-01-06"
      />
      <ItemListJsonLd items={hoodiesItems} name="OOPBUY Hoodies Spreadsheet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">🧥</span>
            <h1 className="text-4xl font-bold text-gray-900">
              OOPBUY Hoodies Spreadsheet 2026
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl">
            Premium Hoodies und Pullover im OOPBUY Spreadsheet.
            Essentials, Nike Tech Fleece, Supreme Box Logo und weitere beliebte Marken.
          </p>
        </div>

        {/* Popular Brands */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Beliebte Marken</h2>
          <div className="flex flex-wrap gap-3">
            {['Essentials', 'Nike Tech Fleece', 'Supreme', 'Stüssy', 'Palm Angels', 'Represent', 'Yeezy Gap'].map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 cursor-pointer"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* Top Sellers */}
        <div className="bg-green-50 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Verkäufer für Hoodies</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">GMAN</div>
              <div className="text-sm text-gray-600">Essentials, beste Qualität</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">Husky</div>
              <div className="text-sm text-gray-600">Nike Tech Fleece Spezialist</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">Mirror</div>
              <div className="text-sm text-gray-600">Supreme Box Logo</div>
            </div>
          </div>
        </div>

        {/* Main Table */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Hoodies im OOPBUY Spreadsheet</h2>
          <SpreadsheetTable items={hoodiesItems} showFilters={true} />
        </div>

        {/* Size Guide */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-12">
          <h3 className="font-semibold text-yellow-900 mb-2">Größenhinweis für Hoodies</h3>
          <p className="text-yellow-800">
            Bei Hoodies empfehlen wir, die Maßtabelle des Verkäufers zu prüfen. Messen Sie einen gut sitzenden Hoodie
            und vergleichen Sie die Maße. Essentials fallen oft oversized aus, während Nike Tech Fleece eher slim fit ist.
            GMAN bietet detaillierte Größentabellen für alle Produkte.
          </p>
        </div>

        {/* Related Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Weitere Kategorien</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/spreadsheets/schuhe"
              className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-pink-500 hover:shadow-md transition-all"
            >
              <span className="text-3xl mr-4">👟</span>
              <div>
                <div className="font-semibold text-gray-900">Schuhe</div>
                <div className="text-sm text-gray-500">Air Jordan, Nike Dunk, Yeezy</div>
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
