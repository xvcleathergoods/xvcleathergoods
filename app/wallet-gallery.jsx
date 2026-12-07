"use client";

import Image from "next/image";
import { useRef } from "react";

export default function WalletGallery({ photos }) {
  const trackRef = useRef(null);

  function move(direction) {
    const track = trackRef.current;
    const slide = track?.querySelector(".wallet-slide");
    if (!track || !slide) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (slide.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  return (
    <div className="wallet-gallery">
      <div
        className="wallet-gallery-track"
        ref={trackRef}
        role="region"
        aria-label="Wallet photos. Swipe or scroll to browse five photos."
        tabIndex={0}
      >
        {photos.map((photo, index) => (
          <figure className="wallet-slide" key={photo.image}>
            <div className="wallet-slide-frame">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 760px) 84vw, 420px"
                className={photo.fit === "contain" ? "wallet-image-contain" : undefined}
                priority={index === 0}
              />
              <span className="wallet-slide-count" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <figcaption className="wallet-slide-caption">
              <span>{photo.label}</span>
              <span>{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wallet-gallery-controls">
        <p>Swipe to see more colors</p>
        <div className="wallet-gallery-buttons">
          <button type="button" onClick={() => move(-1)} aria-label="Previous wallet photo">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next wallet photo">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
