import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "AGB & Widerrufsbelehrung – Kyo Nails Frankfurt",
  description: "Allgemeine Geschäftsbedingungen und Widerrufsbelehrung von Kyo Nails Frankfurt.",
};

export default function AGBPage() {
  return (
    <>
      <Header />
      <main className="flex-grow main-with-header">
        {/* Page Hero */}
        <div className="legal-page-hero">
          <div className="legal-page-hero-inner">
            <span className="section-subtitle">Rechtliches</span>
            <h1 className="legal-page-title font-title">AGB & Widerrufsbelehrung</h1>
            <div className="section-decor mx-auto"></div>
          </div>
        </div>

        {/* Content */}
        <div className="legal-page-body">
          <div className="legal-page-content">

            <section className="legal-section">
              <h2 className="legal-section-title">Termine & Stornierungen</h2>
              <p className="legal-text">
                Termine, Stornierungen und individuelle Behandlungen werden direkt mit Elly Nails Frankfurt abgestimmt. Bei Fragen zu einem Termin oder zu Leistungen kontaktieren Sie uns bitte telefonisch oder per E-Mail.
              </p>
              <div className="legal-info-card">
                <p>
                  Telefon Frankfurt:{" "}
                  <a href="tel:+496926943712" className="legal-link">069 26 94 37 12</a>
                </p>
                <p>
                  WhatsApp:{" "}
                  <a href="https://wa.me/4915208486888" className="legal-link" target="_blank" rel="noopener noreferrer">015208486888</a>
                </p>
                <p>
                  E-Mail:{" "}
                  <a href="mailto:kyonailsffm@gmail.com" className="legal-link">kyonailsffm@gmail.com</a>
                </p>
              </div>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Datenschutz & Online-Angebot</h2>
              <p className="legal-text">
                Wir freuen uns über Ihr Interesse an unserem Online-Angebot. Der Schutz Ihrer Privatsphäre ist für uns sehr wichtig. Nachstehend informieren wir Sie ausführlich über den Umgang mit Ihren Daten.
              </p>
              <p className="legal-text">
                Weitere Informationen zum Datenschutz finden Sie in unserer{" "}
                <Link href="/datenschutz" className="legal-link">
                  Datenschutzerklärung
                </Link>.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Widerrufsbelehrung</h2>
              <p className="legal-text">
                Verbraucher haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.
              </p>
              <p className="legal-text">
                Um Ihr Widerrufsrecht auszuüben, müssen Sie uns mittels einer eindeutigen Erklärung (z.B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
              </p>
              <div className="legal-info-card">
                <p className="legal-company">Kyo Nails</p>
                <p>Oederweg 33, 60318 Frankfurt am Main</p>
                <p>
                  E-Mail:{" "}
                  <a href="mailto:kyonailsffm@gmail.com" className="legal-link">kyonailsffm@gmail.com</a>
                </p>
              </div>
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
