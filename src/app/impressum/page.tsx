import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Impressum – Kyo Nails Frankfurt",
  description: "Impressum und rechtliche Angaben von Kyo Nails Frankfurt.",
};

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="flex-grow main-with-header">
        {/* Page Hero */}
        <div className="legal-page-hero">
          <div className="legal-page-hero-inner">
            <span className="section-subtitle">Rechtliches</span>
            <h1 className="legal-page-title font-title">Impressum</h1>
            <div className="section-decor mx-auto"></div>
          </div>
        </div>

        {/* Content */}
        <div className="legal-page-body">
          <div className="legal-page-content">

            {/* Angaben */}
            <section className="legal-section">
              <h2 className="legal-section-title">Angaben gemäß § 5 TMG</h2>
              <div className="legal-info-card">
                <p className="legal-company">Kyo Nails</p>
                <p>Oederweg 33</p>
                <p>60318 Frankfurt am Main</p>
              </div>
            </section>

            {/* Geschäftsführer */}
            <section className="legal-section">
              <h2 className="legal-section-title">Vertreten durch</h2>
              <div className="legal-info-card">
                <p>Geschäftsführer/-in: <strong>Van Chuong Do</strong></p>
              </div>
            </section>

            {/* Kontakt */}
            <section className="legal-section">
              <h2 className="legal-section-title">Kontakt</h2>
              <div className="legal-info-card">
                <p>
                  Telefon:{" "}
                  <a href="tel:+496926943712" className="legal-link">
                    +49 (0)69 2694 3712
                  </a>
                </p>
                <p>
                  E-Mail:{" "}
                  <a href="mailto:kyonailsffm@gmail.com" className="legal-link">
                    kyonailsffm@gmail.com
                  </a>
                </p>
              </div>
            </section>

            {/* Registereintrag */}
            <section className="legal-section">
              <h2 className="legal-section-title">Registereintrag</h2>
              <div className="legal-info-card">
                <p>Handelsregisternummer: <em className="text-[var(--color-text-muted)]">wird ergänzt</em></p>
                <p>USt-ID-Nr.: <em className="text-[var(--color-text-muted)]">wird ergänzt</em></p>
              </div>
            </section>

            {/* Gewährleistung */}
            <section className="legal-section">
              <h2 className="legal-section-title">Gewährleistung</h2>
              <p className="legal-text">
                Die Inhalte dieser Website werden von verschiedensten Mitarbeitern sorgfältig recherchiert und zusammengestellt. Dennoch können Fehler und Irrtümer nicht ausgeschlossen werden.
              </p>
              <p className="legal-text">
                Sollten Ihnen irgendwelche Fehler oder Mängel an unseren Seiten auffallen, machen Sie uns bitte darauf aufmerksam. Auch Kritik und Verbesserungsvorschläge sind uns jederzeit willkommen.
              </p>
            </section>

            {/* Urheberrecht */}
            <section className="legal-section">
              <h2 className="legal-section-title">Urheberrecht</h2>
              <p className="legal-text">
                Copyright 2026 Kyonails Frankfurt am Main. Alle Rechte vorbehalten. Inhalt und Struktur der Kyonails Frankfurt am Main unterliegen dem Urheberrecht und anderen Gesetzen zum Schutz geistigen Eigentums. Die Verbreitung oder Veränderung des Inhalts dieser Seiten ist nicht gestattet, des Weiteren darf er weder zu kommerziellen Zwecken kopiert, noch Dritten zugänglich gemacht werden.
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
