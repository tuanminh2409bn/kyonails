"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import BookingModal from "./BookingModal";

interface HeaderProps {
  transparent?: boolean;
}

export default function Header({ transparent = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClass = transparent
    ? scrolled
      ? "header-glass header-scrolled"
      : "header-transparent"
    : "header-glass";

  return (
    <>
      <header className={headerClass}>
        <div className="nav-container relative">
          {/* Hamburger Button for Mobile (on the Left) */}
          <button
            className={`menu-toggle md:hidden ${isMobileMenuOpen ? "active" : ""}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menü umschalten"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>

          {/* Logo/Brand Text (Centered on Mobile, Left on Desktop) */}
          <Link href="/" className="logo-wrapper flex items-center font-title">
            <span className="logo-text">Kyo Nails</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="nav-links hidden md:flex">
            <Link href="/" className="nav-link">
              Startseite
            </Link>
            <Link href="/studio/oeder-weg" className="nav-link">
              Oeder Weg
            </Link>
            <Link href="/studio/nordend" className="nav-link">
              Nordend
            </Link>
          </nav>

          {/* Book button (on the Right) */}
          <div className="book-wrapper hidden md:flex items-center">
            <button
              className="btn-book"
              onClick={() => setIsBookingOpen(true)}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mr-1">
                <path
                  d="M4.67 1.17V2.92M9.33 1.17V2.92M1.75 5.25H12.25M11.08 2.33H2.92C2.27 2.33 1.75 2.85 1.75 3.5V11.08C1.75 11.73 2.27 12.25 2.92 12.25H11.08C11.73 12.25 12.25 11.73 12.25 11.08V3.5C12.25 2.85 11.73 2.33 11.08 2.33Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Termin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav-links">
          <Link href="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
            Startseite
          </Link>
          <Link href="/studio/oeder-weg" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
            Studio Oeder Weg
          </Link>
          <Link href="/studio/nordend" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
            Studio Nordend
          </Link>
          <button
            className="btn-book mt-8 w-full justify-center"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsBookingOpen(true);
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mr-1">
              <path
                d="M4.67 1.17V2.92M9.33 1.17V2.92M1.75 5.25H12.25M11.08 2.33H2.92C2.27 2.33 1.75 2.85 1.75 3.5V11.08C1.75 11.73 2.27 12.25 2.92 12.25H11.08C11.73 12.25 12.25 11.73 12.25 11.08V3.5C12.25 2.85 11.73 2.33 11.08 2.33Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Termin Buchen</span>
          </button>
        </nav>
      </div>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
