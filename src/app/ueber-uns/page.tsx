import { Metadata } from 'next';
import Link from 'next/link';
import { author } from '@/data/spreadsheets';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Über uns – Das OOPBUY Spreadsheets Team',
  description: 'Lernen Sie das Team hinter OOPBUY Spreadsheets kennen. Seit 2022 erstellen wir die beste OOPBUY Spreadsheet Sammlung für die deutsche Community.',
  alternates: {
    canonical: `${siteConfig.url}/ueber-uns`,
  },
};

const breadcrumbItems = [
  { name: 'Über uns', url: '/ueber-uns' },
];

export default function UeberUnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-4xl font-bold text-gray-900 mb-8">Über OOPBUY Spreadsheets</h1>

      <div className="prose prose-lg max-w-none">
        <p className="text-xl text-gray-600 mb-8">
          Willkommen bei OOPBUY Spreadsheets – der führenden deutschsprachigen Ressource
          für verifizierte Produktlinks und Anleitungen rund um den OOPBUY Shopping-Agent.
        </p>

        <h2>Unsere Mission</h2>
        <p>
          Wir haben es uns zur Aufgabe gemacht, deutschen Käufern den Zugang zu chinesischen
          Marktplätzen so einfach wie möglich zu gestalten. Unser <strong>OOPBUY Spreadsheet</strong>
          ist das Ergebnis jahrelanger Erfahrung und kontinuierlicher Pflege durch unsere Community.
        </p>

        <h2>Was wir bieten</h2>
        <ul>
          <li>
            <strong>Verifizierte Produktlinks:</strong> Jedes Produkt in unserem Spreadsheet wurde
            von Community-Mitgliedern getestet und bewertet.
          </li>
          <li>
            <strong>Regelmäßige Updates:</strong> Unser Team aktualisiert das Spreadsheet täglich,
            entfernt veraltete Links und fügt neue Finds hinzu.
          </li>
          <li>
            <strong>Deutschsprachiger Support:</strong> Alle Anleitungen und Beschreibungen sind
            auf Deutsch verfasst, speziell für die DACH-Region.
          </li>
          <li>
            <strong>QC-Foto Archiv:</strong> Wir sammeln Quality Control Fotos, damit Sie vor
            dem Kauf sehen können, wie die Produkte tatsächlich aussehen.
          </li>
        </ul>

        <h2>Unser Team</h2>
        <div className="not-prose">
          <div className="bg-white rounded-xl border border-gray-200 p-6 my-6">
            <div className="flex items-start space-x-4">
              <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl font-bold text-pink-600">{author.name.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{author.name}</h3>
                <p className="text-pink-600">{author.role}</p>
                <p className="text-gray-600 mt-2">{author.bio}</p>
              </div>
            </div>
          </div>
        </div>

        <h2>Unsere Geschichte</h2>
        <p>
          OOPBUY Spreadsheets wurde 2022 gegründet, als wir feststellten, dass es keine
          zuverlässige deutschsprachige Ressource für OOPBUY-Nutzer gab. Was als kleine
          persönliche Liste begann, ist heute zu der größten deutschsprachigen OOPBUY
          Spreadsheet Sammlung gewachsen.
        </p>
        <p>
          Mit über 5.000 zufriedenen Nutzern und mehr als 700 verifizierten Produktlinks
          sind wir stolz darauf, die erste Anlaufstelle für deutsche OOPBUY-Käufer zu sein.
        </p>

        <h2>Transparenz</h2>
        <p>
          Wir legen großen Wert auf Transparenz und Ehrlichkeit. Unsere Bewertungen basieren
          ausschließlich auf echten Community-Erfahrungen. Wir erhalten keine Zahlungen von
          Verkäufern und bewerten alle Produkte objektiv.
        </p>

        <div className="bg-pink-50 border-l-4 border-pink-500 p-6 my-8 rounded-r-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Wichtiger Hinweis</h3>
          <p className="text-pink-800">
            OOPBUY Spreadsheets ist ein unabhängiges Informationsportal und steht in keiner
            offiziellen Verbindung zu OOPBUY oder anderen genannten Marken und Unternehmen.
            Alle Produktnamen und Marken sind Eigentum ihrer jeweiligen Inhaber.
          </p>
        </div>

        <h2>Kontakt</h2>
        <p>
          Haben Sie Fragen, Anregungen oder möchten Sie einen neuen Fund zum Spreadsheet
          hinzufügen? Wir freuen uns über Ihre Nachricht!
        </p>
        <p>
          E-Mail: kontakt@oopbuy-spreadsheets.com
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
          href="/oopbuy-anleitung"
          className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
        >
          Anleitung lesen
        </Link>
      </div>
    </div>
  );
}
