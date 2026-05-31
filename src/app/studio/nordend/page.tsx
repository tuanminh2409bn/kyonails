import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

export default function NordendStudioPage() {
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
            <span className="text-[var(--color-text-main)] font-medium">Nordend</span>
          </div>
        </nav>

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
              Luxuriöse Behandlungen für Hände, Füße und Wimpern im Herzen von Frankfurt Nordend (Berger Straße).
            </p>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="services-section">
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
        <section className="py-24 bg-[var(--color-nude-light)]">
          <Gallery />
        </section>

        {/* INFO, OPENING HOURS & CONTACT */}
        <section id="contact" className="info-section py-24">
          <div className="info-grid">
            
            {/* About branch */}
            <div className="about-content">
              <h2 className="font-title text-3xl uppercase tracking-wider mb-8 text-[var(--color-brand-gold)]">
                Exklusiver Service im Nordend
              </h2>
              <p className="about-p">
                Unsere Filiale im **Nordend** liegt gut erreichbar auf der beliebten **Berger Straße**. Dieses Studio verkörpert unseren "Clean Beauty" Ansatz perfekt: ein helles, minimalistisches Interieur, in dem Sie entspannen können, während wir uns um Ihre Maniküre und Kosmetik kümmern.
              </p>
              <p className="about-p">
                Unser Team in Nordend besteht aus zertifizierten Master-Stylistinnen, die auf anspruchsvolle russische Maniküre und fotorealistisches Nageldesign spezialisiert sind. Wir freuen uns darauf, Sie zu verwöhnen.
              </p>
              <p className="about-p font-semibold">
                Buchen Sie noch heute Ihre persönliche Auszeit bei Kyo Nails Nordend.
              </p>
            </div>

            {/* Opening hours & map */}
            <div className="details-box" id="details">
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
                  Mo. - Fr.: 09:00 - 20:00 Uhr<br />
                  Sa.: 09:00 - 18:00 Uhr<br />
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
        </section>

      </main>

      <Footer />
    </>
  );
}
