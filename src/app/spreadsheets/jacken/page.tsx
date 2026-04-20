import { Metadata } from 'next';
import Link from 'next/link';
import { jackenItems } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { BreadcrumbJsonLd, ItemListJsonLd, WebPageJsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Jacken Spreadsheet 2026 – North Face, Arcteryx, Moncler',
  description: 'Das beste OOPBUY Spreadsheet für Jacken 2026. The North Face Nuptse, Arcteryx, Nike ACG und mehr. Premium Qualität von verifizierten Verkäufern.',
  alternates: {
    canonical: `${siteConfig.url}/spreadsheets/jacken`,
  },
  openGraph: {
    title: 'OOPBUY Jacken Spreadsheet 2026',
    description: 'Die besten Jacken im OOPBUY Spreadsheet. North Face Nuptse, Arcteryx, Nike ACG.',
    url: `${siteConfig.url}/spreadsheets/jacken`,
  },
};

const breadcrumbItems = [
  { name: 'Spreadsheets', url: '/oopbuy-spreadsheet' },
  { name: 'Jacken', url: '/spreadsheets/jacken' },
];

export default function JackenPage() {
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        title="OOPBUY Jacken Spreadsheet 2026"
        description="Die besten Jacken und Winterjacken im OOPBUY Spreadsheet"
        url="/spreadsheets/jacken"
        dateModified="2026-01-06"
      />
      <ItemListJsonLd items={jackenItems} name="OOPBUY Jacken Spreadsheet" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb items={breadcrumbItems} />

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl">🧥</span>
            <h1 className="text-4xl font-bold text-gray-900">
              OOPBUY Jacken Spreadsheet 2026
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl">
            Hochwertige Jacken im OOPBUY Spreadsheet. The North Face Nuptse, Arcteryx,
            Nike ACG Gore-Tex und viele weitere Premium-Marken.
          </p>
        </div>

        {/* Popular Brands */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Beliebte Marken</h2>
          <div className="flex flex-wrap gap-3">
            {['The North Face', 'Arcteryx', 'Nike ACG', 'Carhartt WIP', 'Stone Island', 'Canada Goose', 'Moncler'].map((brand) => (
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
        <div className="bg-purple-50 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Top Verkäufer für Jacken</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">Husky</div>
              <div className="text-sm text-gray-600">North Face Nuptse Spezialist</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">Repcourier</div>
              <div className="text-sm text-gray-600">Arcteryx, Premium Gore-Tex</div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <div className="font-semibold text-gray-900">TopStoney</div>
              <div className="text-sm text-gray-600">Stone Island Experte</div>
            </div>
          </div>
        </div>

        {/* Season Info */}
        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 mb-12">
          <h3 className="font-semibold text-blue-900 mb-2">Saisonale Hinweise</h3>
          <p className="text-pink-800">
            Winterjacken wie die North Face Nuptse sind besonders im Herbst und Winter gefragt.
            Bestellen Sie frühzeitig, da die Nachfrage in der kalten Jahreszeit stark ansteigt und
            beliebte Modelle schnell ausverkauft sein können. Versandzeiten können ebenfalls länger sein.
          </p>
        </div>

        {/* Main Table */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Jacken im OOPBUY Spreadsheet</h2>
          <SpreadsheetTable items={jackenItems} showFilters={true} />
        </div>

        {/* Size Guide */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-12">
          <h3 className="font-semibold text-yellow-900 mb-2">Größenhinweis für Jacken</h3>
          <p className="text-yellow-800">
            Bei Jacken ist es besonders wichtig, die Maßtabelle zu prüfen. Messen Sie Ihre Körpermaße
            und vergleichen Sie diese mit den Angaben des Verkäufers. Bedenken Sie, dass Sie unter der Jacke
            möglicherweise einen Hoodie oder Pullover tragen möchten. Die meisten Käufer empfehlen,
            bei asiatischen Größen 1-2 Größen größer zu bestellen.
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
              href="/spreadsheets/hoodies"
              className="flex items-center p-4 bg-white rounded-lg border border-gray-200 hover:border-pink-500 hover:shadow-md transition-all"
            >
              <span className="text-3xl mr-4">🧥</span>
              <div>
                <div className="font-semibold text-gray-900">Hoodies</div>
                <div className="text-sm text-gray-500">Essentials, Nike Tech Fleece, Supreme</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
