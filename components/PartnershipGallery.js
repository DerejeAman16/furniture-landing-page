"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const partnershipImages = [
  {
    src: "/images/partnership/launch-01.webp",
    alt: "Ribbon-cutting ceremony marking the Yusra Home and Ashley Furniture partnership",
  },
  {
    src: "/images/partnership/launch-02.webp",
    alt: "Yusra Home representative speaking to the press at the partnership event",
  },
  {
    src: "/images/partnership/launch-03.webp",
    alt: "Yusra Home and Ashley Furniture representatives gathered at the launch event",
  },
  {
    src: "/images/partnership/launch-04.webp",
    alt: "Ashley Furniture representative speaking at the partnership announcement",
  },
  {
    src: "/images/partnership/launch-05.webp",
    alt: "Representatives holding signed documents at the partnership ceremony",
  },
  {
    src: "/images/partnership/launch-06.webp",
    alt: "Partnership representatives gathered outside the Ashley showroom",
  },
  {
    src: "/images/partnership/launch-07.webp",
    alt: "Yusra Home and Ashley Furniture delegation at the showroom opening",
  },
];

export function PartnershipGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const closeLightbox = () => setSelectedIndex(null);

  const showImage = (index, nextDirection = 1) => {
    setDirection(nextDirection);
    setSelectedIndex((index + partnershipImages.length) % partnershipImages.length);
  };

  const moveImage = (step) => {
    showImage(selectedIndex + step, step);
  };

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setDirection(-1);
        setSelectedIndex((current) =>
          (current - 1 + partnershipImages.length) % partnershipImages.length
        );
      }
      if (event.key === "ArrowRight") {
        setDirection(1);
        setSelectedIndex((current) => (current + 1) % partnershipImages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const slideVariants = {
    enter: (slideDirection) => ({
      opacity: 0,
      x: reduceMotion ? 0 : slideDirection > 0 ? 80 : -80,
      scale: reduceMotion ? 1 : 0.98,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (slideDirection) => ({
      opacity: 0,
      x: reduceMotion ? 0 : slideDirection > 0 ? -80 : 80,
      scale: reduceMotion ? 1 : 0.98,
    }),
  };

  return (
    <>
      <section className="bg-stone/50 py-20 md:py-28">
        <div className="page-shell">
          <Reveal className="grid gap-6 border-b border-ink/15 pb-10 md:grid-cols-[0.85fr_1.15fr] md:items-end">
            <h2 className="max-w-3xl text-balance font-display text-4xl font-light leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              A partnership made official.
            </h2>
            <p className="max-w-xl text-sm leading-7 text-ink/60 md:justify-self-end">
              Moments from the ceremony that welcomed Ashley Furniture to Ethiopia
              through its official partnership with Yusra Home.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-flow-dense grid-cols-2 gap-1 md:h-[840px] md:grid-cols-12 md:grid-rows-3">
            {partnershipImages.map((image, index) => (
              <Reveal
                key={image.src}
                delay={(index % 3) * 0.06}
                className={
                  index === 0
                    ? "col-span-2 aspect-square md:col-span-6 md:row-span-3 md:aspect-auto"
                    : "aspect-square md:col-span-3 md:row-span-1 md:aspect-auto"
                }
              >
                <button
                  type="button"
                  onClick={() => showImage(index)}
                  className="group relative block h-full w-full min-h-0 cursor-zoom-in overflow-hidden bg-stone focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                  aria-label={`Open image ${index + 1} of ${partnershipImages.length}: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-wood-900/0 transition-colors duration-500 group-hover:bg-wood-900/10" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-ink/85 p-3 text-cream backdrop-blur-xl sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Partnership image gallery"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <div className="flex items-center justify-between px-1 pb-3 sm:px-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream/65">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(partnershipImages.length).padStart(2, "0")}
              </p>
              <button
                type="button"
                onClick={closeLightbox}
                className="grid size-11 place-items-center rounded-full border border-cream/30 bg-ink/30 transition hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                aria-label="Close image gallery"
                autoFocus
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.figure
                  key={partnershipImages[selectedIndex].src}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={partnershipImages[selectedIndex].src}
                    alt={partnershipImages[selectedIndex].alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => moveImage(-1)}
                className="absolute left-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-ink/45 backdrop-blur-md transition hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:left-5 sm:size-12"
                aria-label="Show previous image"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => moveImage(1)}
                className="absolute right-2 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-cream/30 bg-ink/45 backdrop-blur-md transition hover:border-cream hover:bg-cream hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:right-5 sm:size-12"
                aria-label="Show next image"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="mx-auto mt-3 flex w-full max-w-3xl gap-2 overflow-x-auto px-1 pb-1 sm:mt-4">
              {partnershipImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => showImage(index, index >= selectedIndex ? 1 : -1)}
                  className={`relative aspect-square w-14 shrink-0 overflow-hidden rounded-sm border-2 transition sm:w-16 ${
                    selectedIndex === index
                      ? "border-gold opacity-100"
                      : "border-transparent opacity-45 hover:opacity-85"
                  }`}
                  aria-label={`Show image ${index + 1}`}
                  aria-current={selectedIndex === index ? "true" : undefined}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
