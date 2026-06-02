import React from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TeamCarousel from "@/components/TeamCarousel";

export default function HomePage() {
  return (
    <>
      <Header transparent />

      <main className="flex-grow">

        {/* HERO SECTION */}
        <section className="hero-home">
          {/* Ambient Glowing Lights */}
          <div className="ambient-light light-1"></div>
          <div className="ambient-light light-2"></div>
          <div className="ambient-light light-3"></div>

          {/* Sparkle Floating Particles */}
          <div className="sparkle-particle" style={{ left: "5%", width: "4px", height: "4px", animationDelay: "0s", animationDuration: "7s" }}></div>
          <div className="sparkle-particle" style={{ left: "12%", width: "3px", height: "3px", animationDelay: "1.5s", animationDuration: "9s" }}></div>
          <div className="sparkle-particle" style={{ left: "22%", width: "5px", height: "5px", animationDelay: "0.5s", animationDuration: "6s" }}></div>
          <div className="sparkle-particle" style={{ left: "30%", width: "3px", height: "3px", animationDelay: "3s", animationDuration: "8s" }}></div>
          <div className="sparkle-particle" style={{ left: "38%", width: "4px", height: "4px", animationDelay: "2s", animationDuration: "7s" }}></div>
          <div className="sparkle-particle" style={{ left: "45%", width: "5px", height: "5px", animationDelay: "1s", animationDuration: "5s" }}></div>
          <div className="sparkle-particle" style={{ left: "52%", width: "3px", height: "3px", animationDelay: "4s", animationDuration: "10s" }}></div>
          <div className="sparkle-particle" style={{ left: "60%", width: "4px", height: "4px", animationDelay: "2.5s", animationDuration: "8s" }}></div>
          <div className="sparkle-particle" style={{ left: "68%", width: "6px", height: "6px", animationDelay: "0.2s", animationDuration: "6s" }}></div>
          <div className="sparkle-particle" style={{ left: "75%", width: "3px", height: "3px", animationDelay: "3.5s", animationDuration: "9s" }}></div>
          <div className="sparkle-particle" style={{ left: "82%", width: "5px", height: "5px", animationDelay: "1.8s", animationDuration: "7s" }}></div>
          <div className="sparkle-particle" style={{ left: "88%", width: "4px", height: "4px", animationDelay: "4.5s", animationDuration: "8s" }}></div>
          <div className="sparkle-particle" style={{ left: "95%", width: "5px", height: "5px", animationDelay: "0.8s", animationDuration: "6s" }}></div>

          <div className="hero-video-container">
            <Image
              src="/images/green-gold-nageldesign.jpg"
              alt="Kyo Nails Frankfurt background"
              fill
              priority
              className="object-cover opacity-35"
            />
          </div>

          <div className="hero-content">
            <span className="hero-subtitle">Premium Nagel- &amp; Wimpernstudio</span>
            <h1 className="hero-title font-title">
              JA! DAS IST<br />KYO NAILS!
            </h1>
            <p className="hero-description">
              Kreatives Nageldesign &amp; Wimpern-Styling in Frankfurt am Main.
            </p>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section className="about-home-section">
          <div className="about-home-inner">
            {/* Image with decorative border */}
            <div className="about-home-img-outer">
              <div className="about-home-img-deco" aria-hidden="true"></div>
              <div className="about-home-img-wrap">
                <Image
                  src="/images/att.lyRVaGgbsIYf94__W3RHhX_CgoIMYDhlrtkI5VpcJRY.jpg"
                  alt="Kyo Nails Studio Atmosphäre Frankfurt"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Text content */}
            <div className="about-home-content">
              <span className="section-subtitle">Über Uns</span>
              <h2 className="section-title">Schönheit mit Leidenschaft</h2>
              <div className="section-decor"></div>
              <p className="about-home-text">
                Willkommen bei Kyo Nails – Ihrem Premium-Studio für Nageldesign und Wimpern-Styling in Frankfurt am Main. Mit zwei exklusiven Standorten bieten wir Ihnen ein unvergessliches Beauty-Erlebnis in eleganter, entspannter Atmosphäre.
              </p>
              <p className="about-home-text">
                Unsere zertifizierten Master-Stylistinnen beherrschen die russische Maniküre auf höchstem Niveau und setzen Ihre Wünsche mit Leidenschaft und Präzision um – für Ergebnisse, die begeistern und dauerhaft überzeugen.
              </p>
              <div className="about-home-stats">
                <div className="about-stat">
                  <span className="about-stat-num">5+</span>
                  <span className="about-stat-label">Jahre Erfahrung</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">2</span>
                  <span className="about-stat-label">Exklusive Studios</span>
                </div>
                <div className="about-stat">
                  <span className="about-stat-num">1k+</span>
                  <span className="about-stat-label">Glückliche Kunden</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BRANCHES (STUDIOS) SECTION */}
        <section className="studios-section py-24">
          <div className="section-header mb-16">
            <span className="section-subtitle">Unsere Standorte</span>
            <h2 className="section-title">Wählen Sie Ihr Studio</h2>
            <div className="section-decor"></div>
          </div>

          <div className="studios-grid">

            {/* Card 1: Oeder Weg */}
            <Link href="/studio/oeder-weg" className="studio-card group">
              <Image
                src="/images/nail1.jpeg"
                alt="Kyo Nails Studio Oeder Weg"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="studio-card-bg"
              />
              <div className="studio-card-overlay"></div>
              <div className="studio-card-content">
                <span className="studio-card-subtitle">Frankfurt</span>
                <h3 className="studio-card-title font-title">Oeder Weg</h3>
                <span className="studio-card-cta">Studio-Details &rarr;</span>
              </div>
            </Link>

            {/* Card 2: Nordend */}
            <Link href="/studio/nordend" className="studio-card group">
              <Image
                src="/images/nail2.jpeg"
                alt="Kyo Nails Studio Nordend"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="studio-card-bg"
              />
              <div className="studio-card-overlay"></div>
              <div className="studio-card-content">
                <span className="studio-card-subtitle">Frankfurt</span>
                <h3 className="studio-card-title font-title">Nordend</h3>
                <span className="studio-card-cta">Studio-Details &rarr;</span>
              </div>
            </Link>

          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="team-section">
          <div className="team-container">
            <div className="section-header">
              <span className="section-subtitle">Unser Team</span>
              <h2 className="section-title">Die Menschen hinter Kyo Nails</h2>
              <div className="section-decor"></div>
            </div>
            <TeamCarousel />
          </div>
        </section>

        {/* BRAGGING/INFO SECTION */}
        <section className="info-brag-section">
          <div className="info-brag-card">
            <h3 className="info-brag-title">
              Clean Beauty &amp; Premium Pflege
            </h3>
            <div className="info-brag-decor"></div>
            <p className="info-brag-text">
              Bei Kyo Nails stehen Ihre Wünsche und das Wohlbefinden Ihrer Hände und Wimpern im Mittelpunkt.
              Unsere ausgebildeten Stylistinnen nutzen modernste Techniken wie die russische Maniküre und
              hochwertigste Gellacke, um Ihnen langanhaltende und atemberaubende Ergebnisse zu garantieren.
              Genießen Sie eine Auszeit in entspannter Wohlfühlatmosphäre.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
