import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Haftungsausschluss – Kyo Nails Frankfurt",
  description: "Haftungsausschluss von Kyo Nails Frankfurt.",
};

export default function HaftungsausschlussPage() {
  return (
    <>
      <Header />
      <main className="flex-grow main-with-header">
        {/* Page Hero */}
        <div className="legal-page-hero">
          <div className="legal-page-hero-inner">
            <span className="section-subtitle">Rechtliches</span>
            <h1 className="legal-page-title font-title">Haftungsausschluss</h1>
            <div className="section-decor mx-auto"></div>
          </div>
        </div>

        {/* Content */}
        <div className="legal-page-body">
          <div className="legal-page-content">

            <section className="legal-section">
              <h2 className="legal-section-title">Haftung für Inhalte</h2>
              <p className="legal-text">
                Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir dennoch keine Gewähr übernehmen. Externe Links führen zu Inhalten fremder Anbieter; für diese Inhalte ist der jeweilige Anbieter verantwortlich.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Haftung für Links</h2>
              <p className="legal-text">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
              <p className="legal-text">
                Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
              </p>
            </section>

            <section className="legal-section">
              <h2 className="legal-section-title">Urheberrecht</h2>
              <p className="legal-text">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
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
