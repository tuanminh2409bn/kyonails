"use client";

import React, { useState } from "react";
import Image from "next/image";

interface GalleryItem {
  src: string;
  alt: string;
  category: "nails" | "lashes";
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/blue-french-nageldesign.jpg",
    alt: "Blue French Nageldesign",
    category: "nails",
  },
  {
    src: "/images/flower-nageldesign.jpg",
    alt: "Flower Nageldesign Art",
    category: "nails",
  },
  {
    src: "/images/green-gold-nageldesign.jpg",
    alt: "Luxus Green Gold Nails",
    category: "nails",
  },
  {
    src: "/images/leo-french-nageldesign.jpg",
    alt: "Leopard French Nails",
    category: "nails",
  },
  {
    src: "/images/wimpern-cat-eye-frankfurt.jpg",
    alt: "Wimpernverlängerung Cat Eye Look",
    category: "lashes",
  },
  {
    src: "/images/wimpern-natur-look-frankfurt.jpg",
    alt: "Natürliche Wimpernverlängerung",
    category: "lashes",
  },
  {
    src: "/images/wimpern-soft-look-frankfurt.jpg",
    alt: "Milde Wimpernverlängerung Frankfurt",
    category: "lashes",
  },
  {
    src: "/images/wimpern-volumen-frankfurt.jpg",
    alt: "Wimpern Volumen Look",
    category: "lashes",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "nails" | "lashes">("all");

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <div className="gallery-container">
      <div className="section-header">
        <span className="section-subtitle">Inspirationen</span>
        <h2 className="section-title">Unsere Arbeiten</h2>
        <div className="section-decor"></div>
      </div>

      {/* Tabs */}
      <div className="gallery-tabs-container">
        <button
          onClick={() => setFilter("all")}
          className={`gallery-tab-btn ${filter === "all" ? "active" : ""}`}
        >
          Alle
        </button>
        <button
          onClick={() => setFilter("nails")}
          className={`gallery-tab-btn ${filter === "nails" ? "active" : ""}`}
        >
          Nägel
        </button>
        <button
          onClick={() => setFilter("lashes")}
          className={`gallery-tab-btn ${filter === "lashes" ? "active" : ""}`}
        >
          Wimpern
        </button>
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {filteredItems.map((item, index) => (
          <div key={index} className="gallery-item group">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="gallery-img object-cover group-hover:scale-108 transition-transform duration-500"
            />
            <div className="gallery-hover opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span>{item.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
