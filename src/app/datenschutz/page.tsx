import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Datenschutz – Kyo Nails Frankfurt",
  description: "Datenschutzerklärung von Kyo Nails Frankfurt.",
};

export default function DatenschutzPage() {
  return (
    <>
      <Header />
      <main className="flex-grow main-with-header">
        {/* Page Hero */}
        <div className="legal-page-hero">
          <div className="legal-page-hero-inner">
            <span className="section-subtitle">Rechtliches</span>
            <h1 className="legal-page-title font-title">Datenschutzerklärung</h1>
            <div className="section-decor mx-auto"></div>
          </div>
        </div>

        {/* Content */}
        <div className="legal-page-body">
          <div className="legal-page-content">

            <section className="legal-section">
              <h2 className="legal-section-title">Allgemeiner Hinweis und Pflichtinformationen</h2>
              <h3 className="legal-subsection-title">Benennung der verantwortlichen Stelle</h3>
              <p className="legal-text">
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <div className="legal-info-card">
                <p className="legal-company">Kyo Nails</p>
                <p>Van Chuong Do</p>
                <p>Oederweg 33</p>
                <p>60318 Frankfurt am Main</p>
              </div>
              <p className="legal-text">
                Die verantwortliche Stelle entscheidet allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z.B. Namen, Kontaktdaten o. Ä.).
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Widerruf Ihrer Einwilligung zur Datenverarbeitung</h2>
              <p className="legal-text">
                Nur mit Ihrer ausdrücklichen Einwilligung sind einige Vorgänge der Datenverarbeitung möglich. Ein Widerruf Ihrer bereits erteilten Einwilligung ist jederzeit möglich. Für den Widerruf genügt eine formlose Mitteilung per E-Mail. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Recht auf Beschwerde bei der zuständigen Aufsichtsbehörde</h2>
              <p className="legal-text">
                Als Betroffener steht Ihnen im Falle eines datenschutzrechtlichen Verstoßes ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu. Zuständige Aufsichtsbehörde bezüglich datenschutzrechtlicher Fragen ist der Landesdatenschutzbeauftragte des Bundeslandes, in dem sich der Sitz unseres Unternehmens befindet. Der folgende Link stellt eine Liste der Datenschutzbeauftragten sowie deren Kontaktdaten bereit:{" "}
                <a
                  href="https://www.bfdi.bund.de/DE/Infothek/Anschriften_Links/anschriften_links-node.html"
                  className="legal-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  bfdi.bund.de
                </a>.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Recht auf Datenübertragbarkeit</h2>
              <p className="legal-text">
                Ihnen steht das Recht zu, Daten, die wir auf Grundlage Ihrer Einwilligung oder in Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an Dritte aushändigen zu lassen. Die Bereitstellung erfolgt in einem maschinenlesbaren Format. Sofern Sie die direkte Übertragung der Daten an einen anderen Verantwortlichen verlangen, erfolgt dies nur, soweit es technisch machbar ist.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Recht auf Auskunft, Berichtigung, Sperrung, Löschung</h2>
              <p className="legal-text">
                Sie haben jederzeit im Rahmen der geltenden gesetzlichen Bestimmungen das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, Herkunft der Daten, deren Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Diesbezüglich und auch zu weiteren Fragen zum Thema personenbezogene Daten können Sie sich jederzeit über die im Impressum aufgeführten Kontaktmöglichkeiten an uns wenden.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">SSL- bzw. TLS-Verschlüsselung</h2>
              <p className="legal-text">
                Aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, die Sie an uns als Seitenbetreiber senden, nutzt unsere Website eine SSL-bzw. TLS-Verschlüsselung. Damit sind Daten, die Sie über diese Website übermitteln, für Dritte nicht mitlesbar. Sie erkennen eine verschlüsselte Verbindung an der „https://" Adresszeile Ihres Browsers und am Schloss-Symbol in der Browserzeile.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Server-Log-Dateien</h2>
              <p className="legal-text">
                In Server-Log-Dateien erhebt und speichert der Provider der Website automatisch Informationen, die Ihr Browser automatisch an uns übermittelt. Dies sind:
              </p>
              <ul className="legal-list">
                <li>Besuchte Seite auf unserer Domain</li>
                <li>Datum und Uhrzeit der Serveranfrage</li>
                <li>Browsertyp und Browserversion</li>
                <li>Verwendetes Betriebssystem</li>
                <li>Referrer URL</li>
                <li>Hostname des zugreifenden Rechners</li>
                <li>IP-Adresse</li>
              </ul>
              <p className="legal-text">
                Es findet keine Zusammenführung dieser Daten mit anderen Datenquellen statt. Grundlage der Datenverarbeitung bildet Art. 6 Abs. 1 lit. b DSGVO, der die Verarbeitung von Daten zur Erfüllung eines Vertrags oder vorvertraglicher Maßnahmen gestattet.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Kontaktformular</h2>
              <p className="legal-text">
                Per Kontaktformular übermittelte Daten werden einschließlich Ihrer Kontaktdaten gespeichert, um Ihre Anfrage bearbeiten zu können oder um für Anschlussfragen bereitzustehen. Eine Weitergabe dieser Daten findet ohne Ihre Einwilligung nicht statt.
              </p>
              <p className="legal-text">
                Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Ein Widerruf Ihrer bereits erteilten Einwilligung ist jederzeit möglich. Für den Widerruf genügt eine formlose Mitteilung per E-Mail. Die Rechtmäßigkeit der bis zum Widerruf erfolgten Datenverarbeitungsvorgänge bleibt vom Widerruf unberührt.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Cookies</h2>
              <p className="legal-text">
                Unsere Website verwendet Cookies. Das sind kleine Textdateien, die Ihr Webbrowser auf Ihrem Endgerät speichert. Cookies helfen uns dabei, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
              </p>
              <p className="legal-text">
                Einige Cookies sind „Session-Cookies." Solche Cookies werden nach Ende Ihrer Browser-Sitzung von selbst gelöscht. Hingegen bleiben andere Cookies auf Ihrem Endgerät bestehen, bis Sie diese selbst löschen. Solche Cookies helfen uns, Sie bei Rückkehr auf unserer Website wiederzuerkennen.
              </p>
              <p className="legal-text">
                Mit einem modernen Webbrowser können Sie das Setzen von Cookies überwachen, einschränken oder unterbinden. Die Deaktivierung von Cookies kann eine eingeschränkte Funktionalität unserer Website zur Folge haben.
              </p>
            </section>

            {/* Back link */}
            <div className="legal-back">
              <Link href="/" className="btn-book">
                ← Zurück zur Startseite
              </Link>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
