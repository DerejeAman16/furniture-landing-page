---
version: 1.0.0
name: Indeco CZ Artisan System
description: A premium design language for high-end custom cabinetry and interior architecture.
colors:
  stone-50: "#fafaf9"
  stone-200: "#e7e5e4"
  stone-800: "#292524"
  stone-900: "#1c1917"
  wood-100: "#F5E6D3"
  wood-200: "#E6D0B3"
  wood-400: "#C19A6B"
  wood-600: "#8B5A2B"
  wood-700: "#654321"
  wood-900: "#3E2B1F"
typography:
  display:
    fontFamily: "Cormorant Garamond"
    fontSize: "72px"
    fontWeight: 300
    lineHeight: "0.95"
  heading-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: "48px"
    fontWeight: 600
    lineHeight: "1.1"
  body-base:
    fontFamily: "Manrope"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: "1.6"
  label-caps:
    fontFamily: "Manrope"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "1"
    letterSpacing: "0.2em"
    textTransform: "uppercase"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "128px"
rounded:
  none: "0px"
  sm: "2px"
  full: "999px"
components:
  nav:
    background: "stone-50/90"
    blur: "md"
    height: "96px"
  button-primary:
    background: "wood-900"
    color: "stone-100"
    radius: "sm"
    font: "label-caps"
  service-card:
    background: "stone-50"
    border: "stone-200"
    shadow: "sm"
    hover: "-8px translate-y"
  form-input:
    background: "stone-900"
    borderBottom: "stone-600"
    focus: "wood-500"
motion:
  slow-zoom: "zoom 20s infinite alternate"
  fade-in-up: "fadeInUp 1s ease-out forwards"
---

## Overview
The Indeco visual system is designed to evoke trust, precision, and the warmth of natural materials. It balances a minimal "Stone" foundation with rich "Wood" accents, mirroring the relationship between a building's structure and its bespoke cabinetry.

## Colors
The palette is split between neutral masonry tones (Stone) and warm timber shades (Wood). Stone 50 is used for primary backgrounds to maintain airiness, while Wood 900 and Stone 900 provide high-contrast depth for text and navigation elements.

## Typography
A sophisticated pairing of Cormorant Garamond (Serif) for headlines and Manrope (Sans) for functional text. Serif headers should utilize tight line heights and occasional italics to signify bespoke craftsmanship.

## Spacing
Utilizes a generous scale to ensure architectural breathing room. Larger sections (64px to 128px) are critical for maintaining a premium, non-cluttered editorial feel.

## Layout
Grid-based with intentional asymmetry. Image compositions often use overlapping borders or offset background panels to create depth and visual interest without relying on complex decorations.

## Elevation & Depth
Depth is achieved through subtle textures and shadows rather than heavy gradients. A 4% opacity SVG noise filter should be applied globally to eliminate digital flatness and simulate material grain.

## Shapes
Strict adherence to sharp corners or very minimal radii (2px). The only circular elements are decorative icons or progress indicators, contrasting against the rectangular nature of furniture design.

## Components
- Navigation: Transparent-to-solid glassmorphism on scroll.
- Hero: Full-bleed imagery with centered typography and atmospheric slow-zoom animations.
- Cards: Clean boxes with icon-heavy headers and uppercase labels.
- Forms: Underlined input style for a cleaner, more architectural aesthetic.

## Motion
Transitions should be deliberate and smooth. Use cubic-bezier(0.16, 1, 0.3, 1) for reveals to mimic the weighted feel of a high-end sliding drawer or door.

## Do's and Don'ts
- Do use high-resolution photography with natural lighting.
- Do use uppercase tracking for all functional labels.
- Don't use vibrant or primary colors (reds, blues, neons).
- Don't use large border radii or rounded buttons.

## Accessibility
Maintain a minimum contrast ratio of 4.5:1 for all body text against stone backgrounds. All interactive elements must have a distinct focus state, preferably utilizing the Wood 500 accent color.
