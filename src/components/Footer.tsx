import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="footer-container">

        {/* Main Footer Grid */}
        <div className="footer-top">
          {/* Column 1: Brand Info */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo font-title">
              Kyo Nails
            </Link>
            <p className="footer-desc">
              Ihr Premium-Nagelstudio und Kosmetiksalon in Frankfurt am Main. Wir stehen für Sauberkeit, Präzision und erstklassige Nail Art.
            </p>
          </div>

          {/* Column 2: Adresse */}
          <div>
            <h4 className="footer-title">Adresse</h4>
            <ul className="footer-links">
              <li className="footer-item footer-address-label">Filiale 1</li>
              <li className="footer-item footer-address-text">Oederweg 33</li>
              <li className="footer-item footer-address-text">60318 Frankfurt am Main</li>
              <li className="footer-item footer-address-label" style={{ marginTop: "14px" }}>Filiale 2</li>
              <li className="footer-item footer-address-text">Frankfurter Straße 104</li>
              <li className="footer-item footer-address-text">61118 Bad Vilbel</li>
            </ul>
          </div>

          {/* Column 3: Kontakt */}
          <div>
            <h4 className="footer-title">Kontakt</h4>
            <ul className="footer-links">
              <li className="footer-item footer-address-label">Frankfurt Filiale</li>
              <li className="footer-item">
                <a href="tel:+4906926943712" className="footer-link">
                  Tel: 069 26 94 37 12
                </a>
              </li>
              <li className="footer-item">
                <a href="https://wa.me/4915208486888" className="footer-link" target="_blank" rel="noopener noreferrer">
                  WhatsApp: 015208486888
                </a>
              </li>
              <li className="footer-item footer-address-label" style={{ marginTop: "14px" }}>Bad Vilbel Filiale</li>
              <li className="footer-item">
                <a href="tel:+4915229104104" className="footer-link">
                  Tel: 015229104104
                </a>
              </li>
              <li className="footer-item">
                <a href="https://wa.me/4915229104104" className="footer-link" target="_blank" rel="noopener noreferrer">
                  WhatsApp: 015229104104
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Öffnungszeiten */}
          <div>
            <h4 className="footer-title">Öffnungszeiten</h4>
            <ul className="footer-links">
              <li className="footer-item footer-address-text">
                Mo – Fr: 10:00 – 20:00 Uhr
              </li>
              <li className="footer-item footer-address-text">
                Samstag: 10:00 – 19:00 Uhr
              </li>
              <li className="footer-item footer-address-text" style={{ marginTop: "8px" }}>
                Sonntag geschlossen
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>&copy; 2026 Kyo Nails. Alle Rechte vorbehalten. Made by{" "}
              <a
                href="https://tutty-lab.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-legal-link font-semibold hover:text-[var(--color-brand-pink)] transition-colors"
              >
                TuttyLab
              </a>
            </span>
          </div>
          <div className="footer-legal-links">
            <Link href="/impressum" className="footer-legal-link">Impressum</Link>
            <Link href="/datenschutz" className="footer-legal-link">Datenschutz</Link>
            <Link href="/haftungsausschluss" className="footer-legal-link">Haftungsausschluss</Link>
            <Link href="/agb" className="footer-legal-link">AGB/Widerrufsbelehrung</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
