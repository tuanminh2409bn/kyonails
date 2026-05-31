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

          {/* Column 2: Navigation */}
          <div>
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li className="footer-item">
                <Link href="/" className="footer-link">Startseite</Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/oeder-weg" className="footer-link">Studio Oeder Weg</Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/nordend" className="footer-link">Studio Nordend</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Studios */}
          <div>
            <h4 className="footer-title">Unsere Studios</h4>
            <ul className="footer-links">
              <li className="footer-item">
                <Link href="/studio/oeder-weg" className="footer-link flex items-center gap-2">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 1C5.24 1 3 3.14 3 5.78 3 9.5 8 15 8 15s5-5.5 5-9.22C13 3.14 10.76 1 8 1Z" />
                    <circle cx="8" cy="5.8" r="1.8" />
                  </svg>
                  <span>Oeder Weg (Frankfurt)</span>
                </Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/nordend" className="footer-link flex items-center gap-2">
                  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 1C5.24 1 3 3.14 3 5.78 3 9.5 8 15 8 15s5-5.5 5-9.22C13 3.14 10.76 1 8 1Z" />
                    <circle cx="8" cy="5.8" r="1.8" />
                  </svg>
                  <span>Nordend (Frankfurt)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Services */}
          <div>
            <h4 className="footer-title">Leistungen</h4>
            <ul className="footer-links">
              <li className="footer-item">
                <Link href="/studio/oeder-weg" className="footer-link">Nagelstudio Frankfurt</Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/oeder-weg" className="footer-link">Russische Maniküre</Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/nordend" className="footer-link">Premium Pediküre</Link>
              </li>
              <li className="footer-item">
                <Link href="/studio/nordend" className="footer-link">Wimpernlifting</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom (Developer attribution) */}
        <div className="footer-bottom">
          <div>
            <span>&copy; {new Date().getFullYear()} Kyo Nails. Webdesign vom </span>
            <Link href="/" className="hover:text-[var(--color-brand-pink)] transition-colors font-medium">
              Kyo Nails Team
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
