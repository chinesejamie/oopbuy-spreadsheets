import { Metadata } from 'next';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung',
  description: 'Datenschutzerklärung für OOPBUY Spreadsheets. Informationen zur Verarbeitung personenbezogener Daten.',
  alternates: {
    canonical: `${siteConfig.url}/datenschutz`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const breadcrumbItems = [
  { name: 'Datenschutz', url: '/datenschutz' },
];

export default function DatenschutzPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={breadcrumbItems} />

      <h1 className="text-4xl font-bold text-gray-900 mb-8">Datenschutzerklärung</h1>

      <div className="prose prose-lg max-w-none">
        <h2>1. Datenschutz auf einen Blick</h2>

        <h3>Allgemeine Hinweise</h3>
        <p>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
          personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
          Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
        </p>

        <h3>Datenerfassung auf dieser Website</h3>
        <p>
          <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
          Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
          Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
        </p>

        <p>
          <strong>Wie erfassen wir Ihre Daten?</strong><br />
          Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei
          kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
          Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme
          erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem
          oder Uhrzeit des Seitenaufrufs).
        </p>

        <h2>2. Hosting</h2>
        <p>
          Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die
          personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den
          Servern des Hosters gespeichert. Hierbei kann es sich v.a. um IP-Adressen,
          Kontaktanfragen, Meta- und Kommunikationsdaten, Vertragsdaten, Kontaktdaten,
          Namen, Webseitenzugriffe und sonstige Daten, die über eine Website generiert
          werden, handeln.
        </p>

        <h2>3. Allgemeine Hinweise und Pflichtinformationen</h2>

        <h3>Datenschutz</h3>
        <p>
          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
          Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der
          gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
        </p>

        <h3>Hinweis zur verantwortlichen Stelle</h3>
        <p>
          Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:<br /><br />
          OOPBUY Spreadsheets<br />
          Max Mustermann<br />
          Musterstraße 123<br />
          12345 Musterstadt<br /><br />
          E-Mail: kontakt@oopbuy-spreadsheets.com
        </p>

        <h3>Speicherdauer</h3>
        <p>
          Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt
          wurde, verbleiben Ihre personenbezogenen Daten bei uns, bis der Zweck für die
          Datenverarbeitung entfällt.
        </p>

        <h2>4. Datenerfassung auf dieser Website</h2>

        <h3>Server-Log-Dateien</h3>
        <p>
          Der Provider der Seiten erhebt und speichert automatisch Informationen in
          sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt.
          Dies sind:
        </p>
        <ul>
          <li>Browsertyp und Browserversion</li>
          <li>verwendetes Betriebssystem</li>
          <li>Referrer URL</li>
          <li>Hostname des zugreifenden Rechners</li>
          <li>Uhrzeit der Serveranfrage</li>
          <li>IP-Adresse</li>
        </ul>

        <h3>Cookies</h3>
        <p>
          Unsere Internetseiten verwenden so genannte &quot;Cookies&quot;. Cookies sind kleine
          Textdateien und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder
          vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft
          (permanente Cookies) auf Ihrem Endgerät gespeichert.
        </p>

        <h2>5. Ihre Rechte</h2>
        <p>
          Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger
          und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben
          außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
          Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese
          Einwilligung jederzeit für die Zukunft widerrufen.
        </p>

        <p className="text-sm text-gray-500 mt-8">
          Stand: Januar 2026
        </p>
      </div>
    </div>
  );
}
