"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import {
  GALLERY_TOTAL_PAGES,
  galleryImages,
  getGalleryPage,
  getGlobalImageIndex,
} from "@/content/gallery";
import { cn } from "@/lib/utils";

interface GalleryLightboxProps {
  images: { src: string; alt: string }[];
  initialIndex: number;
  onClose: () => void;
}

export function GalleryLightbox({
  images,
  initialIndex,
  onClose,
}: GalleryLightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    setIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, goPrev, goNext]);

  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Galerija slika"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20"
        aria-label="Zatvori galeriju"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 md:left-8"
            aria-label="Prethodna slika"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 md:right-8"
            aria-label="Sledeća slika"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div className="relative h-full w-full px-16 py-20 md:px-24">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          className="object-contain"
          sizes="100vw"
          priority
        />
      </div>

      {images.length > 1 && (
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-cream/60">
          {index + 1} / {images.length}
        </p>
      )}
    </div>
  );
}

function GalleryPagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="mt-12 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
      aria-label="Paginacija galerije"
    >
      <Button
        variant="secondary"
        size="icon"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Prethodna stranica"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={cn(
            "flex h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-medium transition-colors sm:h-10 sm:min-w-10 sm:px-3",
            page === currentPage
              ? "bg-bronze text-cream"
              : "bg-charcoal/5 text-charcoal/70 hover:bg-charcoal/10 dark:bg-cream/5 dark:text-cream/70 dark:hover:bg-cream/10"
          )}
        >
          {page}
        </button>
      ))}

      <Button
        variant="secondary"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Sledeća stranica"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  );
}

export function PortfolioGrid() {
  const [currentPage, setCurrentPage] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const pageImages = getGalleryPage(currentPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    document.getElementById("gallery-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <p className="mb-8 text-sm text-charcoal/50 dark:text-cream/50">
        {galleryImages.length} fotografija · Strana {currentPage} od{" "}
        {GALLERY_TOTAL_PAGES}
      </p>

      <div id="gallery-grid" className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {pageImages.map((image, i) => {
          const globalIndex = getGlobalImageIndex(currentPage, i);
          return (
            <FadeIn key={image.filename} delay={(i % 8) * 0.03}>
              <button
                type="button"
                onClick={() => setLightboxIndex(globalIndex)}
                className="group relative aspect-square w-full overflow-hidden rounded-lg bg-charcoal/5"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/40" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream/90 text-charcoal shadow-lg">
                    <ZoomIn className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </div>
              </button>
            </FadeIn>
          );
        })}
      </div>

      <GalleryPagination
        currentPage={currentPage}
        totalPages={GALLERY_TOTAL_PAGES}
        onPageChange={handlePageChange}
      />

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={galleryImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
