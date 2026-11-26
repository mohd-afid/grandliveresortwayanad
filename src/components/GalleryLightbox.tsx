"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
  label?: string;
}

export function GalleryLightbox({
  items,
  columns = 3,
}: {
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setSelectedIndex((i) =>
          i === null ? 0 : (i - 1 + items.length) % items.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, items.length]);

  const gridClass =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div className={`grid ${gridClass} gap-5`}>
        {items.map((item, idx) => (
          <button
            key={item.src + idx}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden bg-[#232323] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D5E5D1]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            {(item.caption || item.label) && (
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="font-serif-display text-lg font-medium text-white">
                  {item.caption || item.label}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#D5E5D1] bg-black/50 px-2.5 py-1">
                  View
                </span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#161616] border border-white/15 p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3">
              <p className="font-serif-display text-lg text-white">
                {activeItem.caption || activeItem.label || activeItem.alt}
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="w-9 h-9 border border-white/25 text-white hover:bg-[#52614E] cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-black">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between pt-3 text-sm text-white/75">
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((i) =>
                    i === null ? 0 : (i - 1 + items.length) % items.length
                  )
                }
                className="px-4 py-1.5 border border-white/20 hover:bg-[#52614E] text-white cursor-pointer"
              >
                &larr; Previous
              </button>
              <span>
                {(selectedIndex ?? 0) + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((i) =>
                    i === null ? 0 : (i + 1) % items.length
                  )
                }
                className="px-4 py-1.5 border border-white/20 hover:bg-[#52614E] text-white cursor-pointer"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
