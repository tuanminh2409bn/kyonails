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
      "Eine russische Maniküre dauert in der Regel 1,5 bis 2,5 Stunden, abhängig vom gewünschten Design und dem Zustand Ihrer Nägel. Wir empfehlen, ausreichend Zeit einzuplanen, damit wir Ihnen das bestmögliche Ergebnis liefern können.",
  },
  {
    question: "Muss ich einen Termin vereinbaren?",
    answer:
      "Ja, wir bitten Sie, einen Termin im Voraus zu buchen. So können wir sicherstellen, dass wir genügend Zeit für Sie einplanen und einen reibungslosen, entspannten Ablauf garantieren. Buchungen sind bequem telefonisch oder per WhatsApp möglich.",
  },
  {
    question: "Welche Produkte verwenden Sie?",
    answer:
      "Wir verwenden ausschließlich zertifizierte Premium-Produkte namhafter Marken. Alle Gellacke, Pflegeprodukte und Wimpernkleber entsprechen den höchsten Sicherheits- und Qualitätsstandards und sind dermatologisch getestet.",
  },
  {
    question: "Wie lange hält Shellac / Gellack?",
    answer:
      "Bei professioneller Anwendung hält Shellac/Gellack in der Regel 2 bis 4 Wochen perfekt – ohne Splitter oder Abplatzer. Die genaue Haltbarkeit hängt von Ihrer Nagelstruktur und dem täglichen Umgang mit den Händen ab.",
  },
  {
    question: "Kann ich ein Wunschdesign mitbringen?",
    answer:
      "Absolut! Wir freuen uns, wenn Sie uns Inspirationsbilder zeigen. Bringen Sie gerne Fotos aus sozialen Medien oder Pinterest mit. Unser Team berät Sie ehrlich und setzt Ihre Vorstellungen so präzise wie möglich um.",
  },
  {
    question: "Bieten Sie auch Pediküre-Behandlungen an?",
    answer:
      "Ja, neben Maniküre bieten wir auch kosmetische Pediküre an – inklusive Fußbad, Hornhautentfernung, Nagelpflege und Lackierung nach Wunsch. Fragen Sie gern bei Terminbuchung nach Verfügbarkeit.",
  },
];

export default function OederWegStudioPage() {
  return (
    <>
      <Header />

      <main className="flex-grow main-with-header">

        {/* HERO */}
        <section className="studio-hero">
          <Image
            src="/images/att.JIvsZqy9XcnJ0KDf4X7_boc1FyUUiAQW59MmcfnNiAM.jpg"
            alt="Kyo Nails Oeder Weg Studio Hero"
            fill
            priority
            className="studio-hero-bg object-cover"
          />
          <div className="studio-hero-overlay"></div>
          <div className="studio-hero-content">
            <div className="studio-hero-badge">
              <span className="pulse-dot"></span>
              <span>Premium Nagel- &amp; Wimpernbar</span>
            </div>
            <h1 className="studio-hero-title font-title">
              Kyo Nails<br />Oeder Weg
            </h1>
            <p className="text-sm text-gray-200 mt-4 max-w-md mx-auto">
              Erstklassige Behandlungen für Hände, Füße und Wimpern – Oeder Weg 33, Frankfurt am Main.
            </p>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section className="studio-about-section">
          <div className="studio-about-inner">
            {/* Text content */}
            <div className="studio-about-text">
              <span className="section-subtitle">Über Uns</span>
              <h2 className="section-title">Willkommen im Oeder Weg</h2>
              <div className="section-decor"></div>
              <p className="studio-about-p">
                Unser Studio im Oeder Weg gehört zu den gefragtesten Adressen für exklusives Nageldesign und Wimpern-Styling in Frankfurt am Main. Wir legen höchsten Wert auf Hygiene, Präzision und die Verwendung zertifizierter Premium-Produkte.
              </p>
              <div className="studio-about-values">
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Russische Maniküre</span>
                    <p className="studio-about-value-desc">Präzise Nagelhautpflege auf höchstem Niveau für ein makelloses, langhaltendes Finish.</p>
                  </div>
                </div>
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Premium Produkte</span>
                    <p className="studio-about-value-desc">Ausschließlich zertifizierte Markenprodukte – sicher, langanhaltend und dermatologisch getestet.</p>
                  </div>
                </div>
                <div className="studio-about-value-item">
                  <div className="studio-about-value-icon">✦</div>
                  <div>
                    <span className="studio-about-value-title">Individuelle Beratung</span>
                    <p className="studio-about-value-desc">Ihr persönlicher Wunsch steht im Mittelpunkt – vom ersten Gespräch bis zum perfekten Ergebnis.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image with decorative border */}
            <div className="studio-about-img-outer">
              <div className="studio-about-img-deco" aria-hidden="true"></div>
              <div className="studio-about-img-wrap">
                <Image
                  src="/images/att.pUJnwQcXi4sHlDYCsxPMzY3bjX98J6poAPd2qj_zLh8.jpg"
                  alt="Kyo Nails Oeder Weg Innenraum"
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
            <span className="section-subtitle">Ausgewählte Behandlungen</span>
            <h2 className="section-title">Unsere Services</h2>
            <div className="section-decor"></div>
          </div>

          <div className="services-grid mt-12">

            {/* Service 1: Manicure */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/blue-french-nageldesign.jpg"
                  alt="Maniküre Oeder Weg"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Maniküre Oeder Weg</h3>
                  <div className="service-card-price">Ab 35,00 €</div>
                  <p className="service-card-desc">
                    Professionelle Pflege für Ihre Hände. Klassische Maniküre, russische Maniküre, Gellack (Shellac), Gel-Modellage und kreative Nail Art.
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
                  src="/images/wimpern-natur-look-frankfurt.jpg"
                  alt="Pediküre Oeder Weg"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Pediküre Oeder Weg</h3>
                  <div className="service-card-price">Ab 45,00 €</div>
                  <p className="service-card-desc">
                    Verwöhnen Sie Ihre Füße mit unserer kosmetischen Fußpflege. Inklusive Fußbad, Peeling, Nagelpflege und auf Wunsch Lack/Gellack.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

            {/* Service 3: Lash lifting */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/wimpern-volumen-frankfurt.jpg"
                  alt="Wimpern Oeder Weg"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Wimpernverlängerung</h3>
                  <div className="service-card-price">Ab 60,00 €</div>
                  <p className="service-card-desc">
                    Wimpernverlängerung für einen atemberaubenden Augenaufschlag. Ob natürlicher Look oder dramatisches Volumen – wir stylen Ihre Lashes perfekt.
                  </p>
                </div>
                <Link href="#contact" className="btn-book text-center justify-center !w-full">
                  Termin Buchen
                </Link>
              </div>
            </div>

            {/* Service 4: Nail Design */}
            <div className="service-card">
              <div className="service-card-img-wrapper">
                <Image
                  src="/images/green-gold-nageldesign.jpg"
                  alt="Nail Design Oeder Weg"
                  fill
                  className="service-card-img"
                />
              </div>
              <div className="service-card-content">
                <div>
                  <h3 className="service-card-title">Nail Art &amp; Design</h3>
                  <div className="service-card-price">Ab 5,00 € / Nagel</div>
                  <p className="service-card-desc">
                    Exklusives Nageldesign nach Ihren Wünschen. Von French Nails, Chrome-Effekt bis hin zu handgemalter Nail Art und ausgefallenen Mustern.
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
                  Absolut begeistert! Ich komme seit einem Jahr zu Kyo Nails und bin jedes Mal aufs Neue fasziniert. Die russische Maniküre ist einfach unvergleichlich – präzise, sauber und das Ergebnis hält wochenlang perfekt.
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">L</div>
                  <div>
                    <span className="feedback-name">Lisa M.</span>
                    <span className="feedback-date">März 2025 · Google Bewertung</span>
                  </div>
                </div>
              </div>

              <div className="feedback-card">
                <div className="feedback-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="feedback-star">★</span>)}
                </div>
                <p className="feedback-text">
                  Ein Erlebnis der Extraklasse. Von der herzlichen Begrüßung bis zum traumhaften Ergebnis – das Team macht einfach alles richtig. Meine Wimpernverlängerung sieht atemberaubend aus und hält fantastisch!
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">S</div>
                  <div>
                    <span className="feedback-name">Sarah K.</span>
                    <span className="feedback-date">Februar 2025 · Google Bewertung</span>
                  </div>
                </div>
              </div>

              <div className="feedback-card">
                <div className="feedback-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="feedback-star">★</span>)}
                </div>
                <p className="feedback-text">
                  Endlich ein Studio, das meine Erwartungen wirklich übertrifft. Das Design, die Atmosphäre, die Produktqualität – alles stimmt. Ich kann Kyo Nails Oeder Weg von ganzem Herzen empfehlen.
                </p>
                <div className="feedback-author">
                  <div className="feedback-avatar">A</div>
                  <div>
                    <span className="feedback-name">Anna B.</span>
                    <span className="feedback-date">Januar 2025 · Google Bewertung</span>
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
                    Oeder Weg 33,<br />60318 Frankfurt am Main
                  </span>
                </div>

                <div className="details-row">
                  <span className="details-label">Telefon:</span>
                  <span className="details-value">
                    <a href="tel:+4915141619858" className="hover:text-[var(--color-brand-pink)] transition-colors">
                      +49 151 4161 9858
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
                    title="Google Maps Kyo Nails Oeder Weg"
                    className="map-iframe"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2559.505711100523!2d8.680654077222384!3d50.1235948715312!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bd0ebcaab113df%3A0xe54e60ea93ad2a25!2sOeder%20Weg%2033%2C%2060318%20Frankfurt%20am%20Main%2C%20Germany!5e0!3m2!1sen!2sus!4v1717144800000!5m2!1sen!2sus"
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
