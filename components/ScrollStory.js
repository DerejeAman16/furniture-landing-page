"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { images } from "@/lib/assets";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const words = "A beautiful room is not assembled all at once. It reveals itself through proportion, texture, light, and the pieces that make everyday life feel considered.".split(" ");

const stories = [
  { title: "Begin with feeling", text: "Before fabric or finish, decide how the room should make you feel.", image: images.lounge },
  { title: "Build with balance", text: "Let generous forms meet quiet details, with space for each piece to breathe.", image: images.detail },
  { title: "Live in the layers", text: "The final room should hold your routines, gatherings, and evolving story.", image: images.decor },
];

export function ScrollStory() {
  const section = useRef(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.fromTo(
      ".story-word",
      { opacity: 0.1 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-copy",
          start: "top 75%",
          end: "bottom 35%",
          scrub: true,
        },
      }
    );

    gsap.utils.toArray(".story-card").forEach((card, index) => {
      const image = card.querySelector(".story-image");
      gsap.fromTo(
        card,
        { y: index ? 110 : 40, scale: 0.92 },
        {
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            end: "top 30%",
            scrub: true,
          },
        }
      );
      gsap.fromTo(
        image,
        { scale: 0.8, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "center 45%",
            scrub: true,
          },
        }
      );
    });
  }, { scope: section });

  return (
    <section ref={section} className="ambient-dark section-space text-cream">
      <div className="page-shell">
        <p className="story-copy mx-auto max-w-6xl text-center text-balance font-display text-[clamp(2.5rem,5vw,5.75rem)] font-light leading-[1.02] tracking-[-0.045em]">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className="story-word inline-block">
              {word}&nbsp;
            </span>
          ))}
        </p>
        <div className="mx-auto mt-32 max-w-5xl lg:mt-48">
          {stories.map((story, index) => (
            <article
              key={story.title}
              className="story-card sticky mb-24 grid min-h-[66vh] overflow-hidden border border-cream/10 bg-slate shadow-[0_-20px_60px_rgba(0,0,0,0.28)] lg:grid-cols-2"
              style={{ top: `${112 + index * 24}px`, zIndex: index + 1 }}
            >
              <div className="flex flex-col justify-end p-8 md:p-12">
                <span className="mb-auto text-xs font-medium tracking-[0.16em] text-gold">Yusra Home</span>
                <h3 className="font-display text-4xl font-light tracking-[-0.03em] md:text-6xl">{story.title}</h3>
                <p className="mt-5 max-w-md leading-7 text-cream/60">{story.text}</p>
              </div>
              <div className="story-image relative min-h-[340px] overflow-hidden">
                <Image src={story.image.src} alt={story.image.alt} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover transition-transform duration-700 ease-out hover:scale-105" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
