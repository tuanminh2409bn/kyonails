"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

interface TeamMember {
  number: string;
  name: string;
  role: string;
  desc: string;
  image: string;
  imageAlt: string;
  tags: string[];
}

const TEAM: TeamMember[] = [
  {
    number: "01",
    name: "Mitarbeiterin 1",
    role: "Nail Artist",
    desc: "Leidenschaftliche Nail Artistin mit Spezialisierung auf russische Maniküre und handgemaltes Nail Art Design.",
    image: "/images/nhanvien1.webp",
    imageAlt: "Mitarbeiterin 1 – Nail Artist",
    tags: ["Russische Maniküre", "Nail Art", "Shellac"],
  },
  {
    number: "02",
    name: "Mitarbeiterin 2",
    role: "Nail & Beauty Expertin",
    desc: "Expertin für Gel-Modellage und kreative Nageldesigns auf höchstem Niveau.",
    image: "/images/nhanvien2.jpg",
    imageAlt: "Mitarbeiterin 2 – Nail & Beauty Expertin",
    tags: ["Gel-Modellage", "Nageldesign", "Pediküre"],
  },
  {
    number: "03",
    name: "Mitarbeiterin 3",
    role: "Lash & Brow Stylistin",
    desc: "Spezialistin für Wimpernverlängerung, Lash Lift und Augenbrauen-Lamination.",
    image: "/images/nhanvien3.jpg",
    imageAlt: "Mitarbeiterin 3 – Lash Stylistin",
    tags: ["Wimpernverlängerung", "Lash Lift", "Brow Design"],
  },
  {
    number: "04",
    name: "Mitarbeiterin 4",
    role: "Senior Nail Artist",
    desc: "Mit jahrelanger Erfahrung setzt sie Trends im Bereich French Nails, Chrome und Nail Art.",
    image: "/images/nhanvien4.jpg",
    imageAlt: "Mitarbeiterin 4 – Senior Nail Artist",
    tags: ["French Nails", "Chrome Effect", "Nail Art"],
  },
  {
    number: "05",
    name: "Mitarbeiterin 5",
    role: "Beauty & Wellness Expertin",
    desc: "Ihre Stärke liegt in der Premium-Pediküre und Fußpflege für ein rundum verwöhnendes Erlebnis.",
    image: "/images/nhanvien5.jpg",
    imageAlt: "Mitarbeiterin 5 – Beauty Expertin",
    tags: ["Premium Pediküre", "Fußpflege", "Wellness"],
  },
  {
    number: "06",
    name: "Mitarbeiterin 6",
    role: "Nail Design Spezialistin",
    desc: "Kreative Nail Design Spezialistin mit einem besonderen Gespür für individuelle Wunschdesigns.",
    image: "/images/nhanvien6.jpg",
    imageAlt: "Mitarbeiterin 6 – Design Spezialistin",
    tags: ["Wunschdesign", "Acryl", "Gel-Lack"],
  },
];


const AUTO_PLAY_MS = 5500;

export default function TeamCarousel() {
  const [current, setCurrent] = useState(0);
  const [kenBurns, setKenBurns] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const isTransitioning = useRef(false);
  const touchStartX = useRef(0);

  /* ── helpers ─────────────────────────────────── */
  const goTo = useCallback((index: number) => {
    if (isTransitioning.current || index === current) return;
    isTransitioning.current = true;

    // Reset Ken Burns so the new slide always starts at scale(1)
    setKenBurns(false);
    setCurrent(index);
    setProgressKey((k) => k + 1);

    // Two rAF frames ensure the browser has painted scale(1)
    // before starting the 8-second Ken Burns transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setKenBurns(true);
      });
    });

    setTimeout(() => {
      isTransitioning.current = false;
    }, 800);
  }, [current]);

  const next = useCallback(() => goTo((current + 1) % TEAM.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + TEAM.length) % TEAM.length), [current, goTo]);

  /* ── init Ken Burns on first mount ───────────── */
  useEffect(() => {
    const t = setTimeout(() => setKenBurns(true), 120);
    return () => clearTimeout(t);
  }, []);

  /* ── auto-play ───────────────────────────────── */
  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(next, AUTO_PLAY_MS);
    return () => clearTimeout(timer);
  }, [current, isPaused, next]);

  /* ── touch / swipe ───────────────────────────── */
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  };

  /* ── render ──────────────────────────────────── */
  return (
    <div
      className="tc-wrap"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Auto-play progress bar */}
      <div className="tc-progress">
        {!isPaused && <div key={progressKey} className="tc-progress-bar" />}
      </div>

      {/* Slides – CSS grid stacking */}
      <div className="tc-track">
        {TEAM.map((member, index) => (
          <div
            key={index}
            className={`tc-slide${index === current ? " tc-active" : ""}`}
          >
            {/* Left: portrait image with Ken Burns */}
            <div className="tc-img-wrap">
              <Image
                src={member.image}
                alt={member.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="tc-img object-cover"
                priority={index === 0}
                style={{
                  transform:
                    index === current && kenBurns
                      ? "scale(1.08)"
                      : "scale(1)",
                  transition:
                    "transform 9s cubic-bezier(0.4, 0, 0.6, 1)",
                }}
              />
              {/* Subtle gradient overlay on image */}
              <div className="tc-img-overlay" />
            </div>

            {/* Right: member info */}
            <div className="tc-info">
              <span className="tc-number">{member.number}</span>
              <h3 className="tc-name font-title">{member.name}</h3>
              <p className="tc-role">{member.role}</p>
              <div className="tc-divider" />
              <p className="tc-desc">{member.desc}</p>
              <div className="tc-tags">
                {member.tags.map((tag, i) => (
                  <span key={i} className="tc-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation bar */}
      <div className="tc-nav">
        <button
          className="tc-btn"
          onClick={prev}
          aria-label="Vorheriges Teammitglied"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="tc-indicators">
          {TEAM.map((_, i) => (
            <button
              key={i}
              className={`tc-dot${i === current ? " tc-dot-active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Teammitglied ${i + 1}`}
            />
          ))}
        </div>

        <span className="tc-count">
          {String(current + 1).padStart(2, "0")}&nbsp;/&nbsp;
          {String(TEAM.length).padStart(2, "0")}
        </span>

        <button
          className="tc-btn"
          onClick={next}
          aria-label="Nächstes Teammitglied"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
