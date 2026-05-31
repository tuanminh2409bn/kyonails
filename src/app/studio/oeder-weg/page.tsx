import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

export default function OederWegStudioPage() {
  return (
    <>
      <Header />

      <main className="flex-grow main-with-header">
        
        {/* BREADCRUMBS */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <div className="breadcrumbs-container">
            <Link href="/" className="hover:text-[var(--color-brand-pink)]">
              Startseite
            </Link>
            <span className="opacity-50">/</span>
            <Link href="/" className="hover:text-[var(--color-brand-pink)]">
              Studios
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-[var(--color-text-main)] font-medium">Oeder Weg</span>
          </div>
        </nav>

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
              Bringen Sie Ihre Schönheit in die Hände unseres erfahrenen Teams und genießen Sie erstklassige Pflege in Frankfurt Nordend/Oeder Weg.
            </p>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="services-section">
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
        <section className="py-24 bg-[var(--color-nude-light)]">
          <Gallery />
        </section>

        {/* INFO, OPENING HOURS & CONTACT */}
        <section id="contact" className="info-section py-24">
          <div className="info-grid">
            
            {/* About branch */}
            <div className="about-content">
              <h2 className="font-title text-3xl uppercase tracking-wider mb-8 text-[var(--color-brand-gold)]">
                Willkommen bei Kyo Nails Oeder Weg
              </h2>
              <p className="about-p">
                Unser Studio im **Oeder Weg** gehört zu den beliebtesten Adressen für exklusives **Nageldesign** und **Wimpern-Styling** in Frankfurt am Main. Wir legen allergrößten Wert auf Hygiene, Präzision und die Verwendung zertifizierter Premium-Produkte.
              </p>
              <p className="about-p">
                Ob Sie eine klassische Maniküre wünschen, eine professionelle Nagelverlängerung (Gel) oder ein Wimpernlifting für mehr Schwung suchen – unser Team berät Sie individuell und sorgt dafür, dass Sie das Studio mit einem strahlenden Lächeln verlassen.
              </p>
              <p className="about-p font-semibold">
                Sichern Sie sich Ihren Termin bequem telefonisch oder über unsere Online-Terminanfrage. Wir freuen uns auf Sie!
              </p>
            </div>

            {/* Opening hours & map */}
            <div className="details-box" id="details">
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
                  Mo. - Fr.: 09:00 - 20:00 Uhr<br />
                  Sa.: 09:00 - 18:00 Uhr<br />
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
        </section>

      </main>

      <Footer />
    </>
  );
}
