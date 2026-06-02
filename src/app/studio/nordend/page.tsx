import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";

const FAQ_ITEMS = [
  {
    question: "Wie lange dauert eine russische Maniküre?",
    answer:
      "Eine russische Maniküre dauert in der Regel 1,5 bis 2,5 Stunden, abhängig vom gewünschten Design und dem Zustand Ihrer Nägel. Wir nehmen uns die Zeit, die nötig ist, um Ihnen ein wirklich perfektes Ergebnis zu liefern.",
  },
  {
    question: "Muss ich einen Termin vereinbaren?",
    answer:
      "Ja, wir bitten Sie, einen Termin im Voraus zu buchen. So können wir sicherstellen, dass wir genügend Zeit für Sie einplanen und Ihnen einen entspannten, stressfreien Aufenthalt garantieren. Buchungen sind telefonisch oder per WhatsApp möglich.",
  },
  {
    question: "Welche Produkte verwenden Sie?",
    answer:
      "Wir verwenden ausschließlich zertifizierte Premium-Produkte namhafter Marken. Alle Gellacke, Pflegeprodukte und Wimpernkleber entsprechen den höchsten Sicherheits- und Qualitätsstandards und sind dermatologisch getestet.",
  },
  {
    question: "Wie lange hält Shellac / Gellack?",
    answer:
      "Bei professioneller Anwendung hält Shellac/Gellack in der Regel 2 bis 4 Wochen perfekt – ohne Splitter oder Abplatzer. Die genaue Haltbarkeit hängt von Ihrer persönlichen Nagelstruktur und dem Umgang mit Ihren Händen ab.",
  },
  {
    question: "Kann ich ein Wunschdesign mitbringen?",
    answer:
      "Absolut! Wir freuen uns sehr, wenn Sie uns Inspirationsbilder zeigen. Bringen Sie gerne Fotos aus sozialen Medien oder Pinterest mit. Unser Team berät Sie individuell und setzt Ihre Ideen so originalgetreu wie möglich um.",
  },
  {
    question: "Ist das Studio mit öffentlichen Verkehrsmitteln erreichbar?",
    answer:
      "Ja, unser Studio auf der Berger Straße liegt sehr zentral und ist hervorragend mit Bus und Bahn erreichbar. Die nächste Straßenbahn-Haltestelle ist nur wenige Gehminuten entfernt. Auch Parkmöglichkeiten in der Umgebung sind vorhanden.",
  },
];

export default function NordendStudioPage() {
  return (
    <>
      <Header />

      <main className="flex-grow main-with-header">

        {/* HERO */}
        <section className="studio-hero">
          <Image
            src="/images/att.LIj-tMDBlsGrgRKl8jjLezydiKF8vUcDOYhZwHB31Rk.jpg"
            alt="Kyo Nails Nordend Studio Hero"
            fill
            priority
            className="studio-hero-bg object-cover"
          />
          <div className="studio-hero-overlay"></div>
          <div className="studio-hero-content">
            <div className="studio-hero-badge">
              <span className="pulse-dot"></span>
              <span>Exklusives Nagel- &amp; Wimpernerlebnis</span>
            </div>
            <h1 className="studio-hero-title font-title">
              Kyo Nails<br />Nordend
            </h1>
            <p className="text-sm text-gray-200 mt-4 max-w-md mx-auto">
              Luxuriöse Behandlungen für Hände, Füße und Wimpern im Herzen von Frankfurt – Berger Straße 124.
            </p>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section className="studio-about-section">
          <div className="studio-about-inner">
            {/* Text content */}
            <div className="studio-about-text">
              <span className="section-subtitle">Über Uns</span>
              <h2 className="section-title">Exklusiver Service im Nordend</h2>
              <div className="section-decor"></div>
              <p className="studio-about-p">
                Unser Studio auf der Berger Straße verkörpert unseren „Clean Beauty"-Ansatz perfekt: Ein helles, minimalistisches Interieur, in dem Sie sich vom ersten Moment an wohlfühlen und entspannen können.
              </p>
              <div className="studio-about-values">
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Clean Beauty Konzept</span>
                    <p className="studio-about-value-desc">Minimalistische Ästhetik trifft maximalen Komfort – für Ihre perfekte Auszeit.</p>
                  </div>
                </div>
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Master-Stylistinnen</span>
                    <p className="studio-about-value-desc">Zertifiziertes Team, spezialisiert auf russische Maniküre und fotorealistisches Nail Art Design.</p>
                  </div>
                </div>
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Höchste Hygienestandards</span>
                    <p className="studio-about-value-desc">Sterilisierte Instrumente und zertifizierte Produkte für Ihre Sicherheit und Ihr Wohlbefinden.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image with decorative border */}
            <div className="studio-about-img-outer">
              <div className="studio-about-img-deco" aria-hidden="true"></div>
              <div className="studio-about-img-wrap">
                <Image
                  src="/images/att.rTwOUb20P_YyK7EeOdQ0u2DjH4kWvH9bhHXw9PNUI34.jpg"
                  alt="Kyo Nails Nordend Innenraum"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="services-section" style={{ background: "var(--color-nude-light)" }}>
          <div className="section-header">
            <span className="section-subtitle">Exklusive Behandlungen</span>
            <h2 className="section-title">Unsere Services</h2>
            <div className="section-decor"></div>
          </div>

          <div className="services-grid mt-12">

            {/* Service 1: Manicure */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/leo-french-nageldesign.jpg"
                  alt="Maniküre Nordend"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Maniküre Master Level</h3>
                  <div className="service-card-price">Ab 40,00 €</div>
                  <p className="service-card-desc">
                    Maniküre auf allerhöchstem Niveau. Präzise russische Nagelhautpflege, Nagelformung und langanhaltender Premium-Shellac in den Trendfarben.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

            {/* Service 2: Pedicure */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/wimpern-cat-eye-frankfurt.jpg"
                  alt="Pediküre Nordend"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Premium Pediküre</h3>
                  <div className="service-card-price">Ab 50,00 €</div>
                  <p className="service-card-desc">
                    Intensive Fußpflege für vitale und schöne Füße. Sanfte Hornhautentfernung, Nagelmodellage, reichhaltige Feuchtigkeitspflege und Massage.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

            {/* Service 3: Lashes */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/wimpern-soft-look-frankfurt.jpg"
                  alt="Wimpernverlängerung Nordend"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Lash Lifting &amp; Styling</h3>
                  <div className="service-card-price">Ab 55,00 €</div>
                  <p className="service-card-desc">
                    Wimpernlifting (Lash Lift) für dauerhaften Schwung und intensive Farbe ganz ohne künstliche Wimpern. Perfekt für einen natürlichen Beauty-Look.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

            {/* Service 4: Brow Design */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/flower-nageldesign.jpg"
                  alt="Augenbrauen Nordend"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Augenbrauen-Lamination</h3>
                  <div className="service-card-price">Ab 35,00 €</div>
                  <p className="service-card-desc">
                    Laminierung und Färben der Brauen für den perfekten Bushy-Brow-Effekt. Definiert Ihr Gesicht und spart Zeit beim täglichen Make-up.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* GALLERY SECTION */}
        <section className="pt-24 bg-[var(--color-nude-light)]">
          <Gallery />
        </section>

        {/* FEEDBACK / TESTIMONIALS SECTION */}
        <section className="feedback-section">
          <div className="feedback-container">
            <div className="section-header">
              <span className="section-subtitle">Bewertungen</span>
              <h2 className="section-title">Was unsere Kunden sagen</h2>
              <div className="section-decor"></div>
            </div>
            <div className="feedback-grid">

              <div className="feedback-card">
                <div className="feedback-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="feedback-star">★</span>)}
                </div>
                <p className="feedback-text">
                  Ich bin regelmäßige Kundin im Nordend-Studio und begeistert von der Qualität. Die Stylistinnen sind unglaublich geschickt und das Ergebnis übertrifft jedes Mal meine Erwartungen. Absolute Empfehlung!
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">J</div>
                  <div>
                    <span className="feedback-name">Julia W.</span>
                    <span className="feedback-date">April 2025 · Google Bewertung</span>
                  </div>
                </div>
              </div>

              <div className="feedback-card">
                <div className="feedback-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="feedback-star">★</span>)}
                </div>
                <p className="feedback-text">
                  Die Augenbrauen-Lamination war ein Traum! Das Team im Nordend ist so professionell und freundlich. Das Studio selbst ist wunderschön und einladend. Ich bin schon Stammkundin!
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">M</div>
                  <div>
                    <span className="feedback-name">Mia S.</span>
                    <span className="feedback-date">März 2025 · Google Bewertung</span>
                  </div>
                </div>
              </div>

              <div className="feedback-card">
                <div className="feedback-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="feedback-star">★</span>)}
                </div>
                <p className="feedback-text">
                  Traumhaftes Studio auf der Berger Straße! Die Atmosphäre ist edel und entspannend, der Service ist top und die Ergebnisse sprechen für sich. Meine Nägel sehen immer makellos aus.
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">L</div>
                  <div>
                    <span className="feedback-name">Laura N.</span>
                    <span className="feedback-date">Februar 2025 · Google Bewertung</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="faq-section">
          <div className="faq-inner">
            <div className="section-header">
              <span className="section-subtitle">FAQ</span>
              <h2 className="section-title">Häufig gestellte Fragen</h2>
              <div className="section-decor"></div>
            </div>
            <FAQ items={FAQ_ITEMS} />
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section">
          <div className="contact-inner">
            <div className="section-header">
              <span className="section-subtitle">Standort</span>
              <h2 className="section-title">Uns Besuchen</h2>
              <div className="section-decor"></div>
            </div>
            <div className="contact-details-wrap">
              <div className="details-box">
                <h3 className="details-title font-title">Details</h3>

                <div className="details-row">
                  <span className="details-label">Adresse:</span>
                  <span className="details-value">
                    Berger Straße 124,<br />60316 Frankfurt am Main
                  </span>
                </div>

                <div className="details-row">
                  <span className="details-label">Telefon:</span>
                  <span className="details-value">
                    <a href="tel:+496990549967" className="hover:text-[var(--color-brand-pink)] transition-colors">
                      +49 69 9054 9967
                    </a>
                  </span>
                </div>

                <div className="details-row mt-6">
                  <span className="details-label">Öffnungszeiten:</span>
                  <span className="details-value">
                    Mo. – Fr.: 09:00 – 20:00 Uhr<br />
                    Sa.: 09:00 – 18:00 Uhr<br />
                    So.: Geschlossen
                  </span>
                </div>

                <div className="map-container">
                  <iframe
                    title="Google Maps Kyo Nails Nordend"
                    className="map-iframe"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2559.882522204561!2d8.698068777222165!3d50.11718797153026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bd0e98f0607a97%3A0x673d32ef30f878f0!2sBerger%20Str.%20124%2C%2060316%20Frankfurt%20am%20Main%2C%20Germany!5e0!3m2!1sen!2sus!4v1717145200000!5m2!1sen!2sus"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
