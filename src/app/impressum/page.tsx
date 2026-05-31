import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ImpressumPage() {
  return (
    <>
      <Header />

      <main className="flex-grow main-with-header">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <h1 className="font-title text-4xl uppercase tracking-wider mb-8 text-[var(--color-brand-gold)]">
            Impressum
          </h1>

          <div className="space-y-6 text-sm text-[var(--color-text-main)] leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold mb-2">Angaben gemäß § 5 TMG:</h2>
              <p className="font-medium">Kyo Nails Studio</p>
              <p>Oeder Weg 33</p>
              <p>60318 Frankfurt am Main</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-2">Vertreten durch:</h2>
              <p>Thanh Tung Trinh</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-2">Kontakt:</h2>
              <p>Telefon: +49 151 4161 9858</p>
              <p>E-Mail: info@kyonails.de</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-2">Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</h2>
              <p>DE 123456789 (Muster)</p>
            </section>

            <section className="pt-6 border-t border-[var(--color-border)]">
              <h2 className="text-lg font-semibold mb-2">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p className="mt-2">
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>
            </section>

            <section className="pt-6 border-t border-[var(--color-border)]">
              <h2 className="text-lg font-semibold mb-2">Haftung für Links</h2>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
              </p>
              <p className="mt-2">
                Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
