import { Metadata } from 'next';
import Link from 'next/link';
import { categories, featuredItems, schuheItems, hoodiesItems, jackenItems } from '@/data/spreadsheets';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'OOPBUY Produktliste 2026 – Alle verfügbaren Produkte',
  description: 'Die komplette OOPBUY Produktliste 2026. Alle Kategorien auf einen Blick: Schuhe, Hoodies, Jacken und mehr. Filterbar und durchsuchbar.',
  alternates: {
    canonical: `${siteConfig.url}/oopbuy-produktliste`,
  },
};

const breadcrumbItems = [
  { name: 'Produktliste', url: '/oopbuy-produktliste' },
];

const allItems = [...schuheItems, ...hoodiesItems, ...jackenItems, ...featuredItems];

export default function ProduktlistePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        OOPBUY Produktliste 2026
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-3xl">
        Alle verfügbaren Produkte in unserem OOPBUY Spreadsheet auf einen Blick.
        Nutzen Sie die Filter, um genau das zu finden, was Sie suchen.
      </p>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/spreadsheets/${category.slug}`}
            className="bg-white rounded-lg border border-gray-200 p-4 text-center hover:border-pink-500 hover:shadow-md transition-all"
          >
            <span className="text-2xl">{category.icon}</span>
            <div className="font-semibold text-gray-900 mt-2">{category.name}</div>
            <div className="text-sm text-gray-500">{category.itemCount} Produkte</div>
          </Link>
        ))}
      </div>

      {/* Filters Info */}
      <div className="bg-pink-50 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-blue-900 mb-2">Filterfunktionen</h2>
        <p className="text-pink-800">
          Nutzen Sie die Suchleiste, um nach Produktnamen oder Verkäufern zu suchen.
          Mit dem Qualitätsfilter können Sie nach bestimmten Batches (LJR, PK, M Batch, etc.)
          filtern. Klicken Sie auf die Spaltenüberschriften, um die Tabelle zu sortieren.
        </p>
      </div>

      {/* Main Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Alle Produkte ({allItems.length})</h2>
        <SpreadsheetTable items={allItems} showFilters={true} />
      </div>

      {/* Category Links */}
      <div className="border-t border-gray-200 pt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Nach Kategorie durchsuchen</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/spreadsheets/schuhe"
            className="block bg-white rounded-xl border border-gray-200 p-6 hover:border-pink-500 hover:shadow-lg transition-all"
          >
            <span className="text-4xl">👟</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-4">Schuhe</h3>
            <p className="text-gray-600 text-sm mt-2">
              Air Jordan, Nike Dunk, Yeezy und mehr
            </p>
          </Link>
          <Link
            href="/spreadsheets/hoodies"
            className="block bg-white rounded-xl border border-gray-200 p-6 hover:border-pink-500 hover:shadow-lg transition-all"
          >
            <span className="text-4xl">🧥</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-4">Hoodies</h3>
            <p className="text-gray-600 text-sm mt-2">
              Essentials, Nike Tech Fleece, Supreme
            </p>
          </Link>
          <Link
            href="/spreadsheets/jacken"
            className="block bg-white rounded-xl border border-gray-200 p-6 hover:border-pink-500 hover:shadow-lg transition-all"
          >
            <span className="text-4xl">🧥</span>
            <h3 className="text-xl font-semibold text-gray-900 mt-4">Jacken</h3>
            <p className="text-gray-600 text-sm mt-2">
              North Face, Arcteryx, Nike ACG
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
