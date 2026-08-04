# Yusra Home — Agent Development Guide

This file is the source of truth for agents working in this repository. Follow it for every implementation, refactor, and review unless the user gives more specific instructions.

## 1. Product Context

- **Brand:** Yusra Home
- **Industry:** Luxury furniture and interior décor
- **Primary market:** Ethiopia
- **Core partnership:** Yusra Home is the first official Ashley Furniture partner in Ethiopia.
- **Audience:** Discerning Ethiopian homeowners, interior designers, property developers, hospitality businesses, and commercial clients.
- **Experience goal:** Present a sophisticated, warm, editorial shopping experience that feels premium, trustworthy, and locally relevant.

Use the brand name **“Yusra Home”** in customer-facing copy. Describe the Ashley relationship accurately as an official partnership/distribution relationship in Ethiopia; do not invent dates, exclusivity claims, certifications, prices, stock status, warranties, or delivery promises.

## 2. Required Technology

- Next.js 14+ using the **App Router**
- React with JavaScript only
- Tailwind CSS
- Framer Motion for purposeful entrance and interaction animation
- Lucide React for interface icons
- Next.js `<Image />` for all content imagery
- Next.js `<Link />` for internal navigation

### Strict language rule

All source files must use `.js` or `.jsx`. Prefer `.js` consistently.

Never add:

- TypeScript source files (`.ts` or `.tsx`)
- Type declarations solely to support application code
- TypeScript configuration

Use JSDoc only when a non-obvious data structure benefits from documentation.

## 3. Target File Structure

Build toward the following structure. Add files only when required by the current task.

```text
app/
  layout.js
  page.js
  globals.css
  catalog/
    page.js
  partnerships/
    page.js
  about/
    page.js
  contact/
    page.js
  showroom/
    page.js
components/
  Logo.js
  Header.js
  Hero.js
  PartnershipBanner.js
  FeaturedCollections.js
  AshleyShowcase.js
  LuxuryGrid.js
  Footer.js
  ui/
lib/
  assets.js
  constants.js
public/
  images/
    logo/
    collections/
    showroom/
```

### Route intent

- `/`: Brand introduction, hero, partnership banner, featured collections, Ashley showcase, luxury lifestyle grid, showroom callout, and footer.
- `/catalog`: Browsable collection/category presentation for living room, bedroom, dining, accents, and related furniture.
- `/partnerships`: Dedicated Ashley Furniture partnership story and product-category showcase.
- `/about`: Yusra Home story, values, design approach, and commitment to the Ethiopian market.
- `/contact`: Inquiry form and contact methods.
- `/showroom`: Addis Ababa showroom information, location/map placeholder, hours placeholder, directions, and visit call to action.

If verified business details are unavailable, label values as placeholders in development data rather than fabricating them.

## 4. Application Architecture

### Server and client components

- Default to React Server Components.
- Add `"use client"` only to the smallest component that needs browser state, event handlers, or Framer Motion.
- Keep page files focused on composition and metadata.
- Keep reusable content, navigation, category, and asset data in `lib/`.
- Do not turn an entire route into a client component just to animate one section.

### Layout

`app/layout.js` owns:

- Site metadata and default Open Graph metadata
- Imported web fonts through `next/font`
- Global header and footer when they are shared across routes
- Global background and text colors

Each route must provide meaningful metadata where appropriate.

### Component contracts

- `<Logo />`: A reusable slot for the local Yusra Home logo. Use `next/image`; accept sensible `className`, priority, and display-size props. Provide a restrained text fallback only until the logo asset is present.
- `<Header />`: Responsive navigation, logo, catalog entry point, and accessible mobile menu.
- `<Hero />`: Premium editorial headline, short supporting copy, primary/secondary actions, and a lifestyle image with correct responsive sizing.
- `<PartnershipBanner />`: Concise, prominent statement that Yusra Home is an official Ashley Furniture partner in Ethiopia, linking to `/partnerships`.
- `<FeaturedCollections />`: Reusable cards for living room, bedroom, dining, and décor categories.
- `<AshleyShowcase />`: Ashley-focused room imagery and product-category storytelling. Make the relationship clear without imitating Ashley trademarks or site chrome.
- `<LuxuryGrid />`: Editorial asymmetric lifestyle grid that remains coherent on small screens.
- `<Footer />`: Navigation, contact/showroom entry points, partnership reference, and legal/copyright area.

Components should accept data through props when reuse or testing benefits from it. Avoid premature abstraction and monolithic page components.

## 5. Visual Direction

### Palette

Use CSS variables and Tailwind theme extensions where practical:

- Deep charcoal: `#121212`
- Warm cream: `#FDFBF7`
- Gold accent: `#D4AF37`
- Rich slate: use a restrained dark neutral that complements charcoal
- Supporting neutrals: warm stone, taupe, and soft gray

Gold is an accent, not a default fill. Maintain generous cream/neutral space and strong charcoal typography.

### Typography and composition

- Use an elegant display serif for headings and a highly legible sans serif for body/UI text.
- Favor editorial scale, disciplined alignment, generous whitespace, and calm rhythm.
- Use clean ecommerce structure and room-setting imagery inspired by Ashley Furniture, while maintaining a distinct Yusra Home identity.
- Avoid generic dashboard styling, excessive rounded cards, heavy gradients, neon effects, and decorative clutter.
- Use subtle borders, controlled shadows, and selective large-radius treatments.

### Responsive behavior

- Implement mobile-first styles.
- Support narrow phones through large desktop displays.
- Prevent horizontal scrolling.
- Ensure navigation, image grids, buttons, and typography adapt gracefully.
- Use consistent content widths and section spacing.

## 6. Ashley Furniture Integration

The partnership must be visible on the home page and receive a dedicated section/page.

Use placeholder content categories such as:

- Living room sets
- Bedroom collections
- Dining room furniture
- Accent furniture and décor

Use original Yusra Home copy. Do not scrape or reproduce Ashley product descriptions, logos, photography, prices, or other copyrighted/trademarked material unless the user supplies it or confirms permission.

When remote Ashley-approved images are available, configure `next.config.js` with a narrow image rule:

```js
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.ashleyfurniture.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
```

Preserve the configuration style already used by the repository. Do not broaden the hostname or pathname unnecessarily.

## 7. Image and Asset Rules

- Every content image must use `next/image`.
- Decorative CSS backgrounds are acceptable only when they are not meaningful content.
- Provide descriptive `alt` text; use `alt=""` for genuinely decorative images.
- Set `width` and `height`, or use `fill` inside a positioned container with a defined aspect ratio.
- Add a correct `sizes` prop for responsive images.
- Use `priority` only for likely above-the-fold Largest Contentful Paint imagery.
- Prefer local, licensed assets in `public/images/`.
- Never hotlink arbitrary third-party images.

Create `lib/assets.js` as the centralized asset utility. It should export stable image objects or functions containing `src`, `alt`, and optional metadata, so placeholder assets can be replaced without editing presentation components.

Example shape:

```js
export const collectionImages = {
  livingRoom: {
    src: "/images/collections/living-room.jpg",
    alt: "Warm luxury living room arranged with layered neutral furniture",
  },
};
```

If an asset is not yet available, use an intentional local placeholder or a clearly marked configurable remote placeholder. Do not leave broken URLs.

## 8. Animation Rules

- Use Framer Motion for restrained fades, rises, staggered reveals, image masks, or hover transitions.
- Keep motion short and smooth; luxury should feel calm rather than theatrical.
- Animate `opacity` and `transform` where possible.
- Respect `prefers-reduced-motion` with Framer Motion’s reduced-motion support or CSS media queries.
- Avoid delaying access to content or making essential interactions animation-dependent.
- Isolate animated wrappers in small client components when the rest of a section can remain server-rendered.

## 9. Accessibility and UX

- Use semantic landmarks and a logical heading hierarchy.
- Include a keyboard-accessible “Skip to content” link.
- Ensure all interactive controls have visible focus styles.
- Maintain WCAG AA color contrast, including gold-accent treatments.
- Give icon-only controls accessible names.
- Ensure mobile menus work with keyboard navigation and expose state via `aria-expanded`.
- Use real buttons for actions and links for navigation.
- Keep tap targets comfortably sized.
- Forms require visible labels, appropriate input types, clear validation, and helpful status messaging.

## 10. Content and Localization

- Write polished, concise, premium copy grounded in Ethiopian context.
- Do not use unsupported superlatives or factual claims.
- Keep content structures ready for future English/Amharic localization; avoid embedding long text inside visual components when it belongs in data.
- Use `ETB` for Ethiopian birr if pricing is introduced, but do not add prices without supplied product data.
- Refer to the showroom as being in Addis Ababa only; exact address, phone, email, opening hours, and map links must remain configured placeholders until verified.

## 11. Code Quality Rules

- Use clear named exports for reusable components; follow the existing project convention when one emerges.
- Use the `@/` alias if configured.
- Keep class lists readable and extract repeated visual patterns into components or utilities.
- Avoid inline styles except for values that are genuinely dynamic.
- Avoid adding dependencies when the current stack can solve the task.
- Never commit secrets, credentials, analytics IDs, private contact data, or environment files containing real values.
- Remove unused imports, dead code, debug logging, and placeholder lorem ipsum before handoff.
- Do not alter unrelated user work.

## 12. Performance and SEO

- Optimize for Core Web Vitals.
- Avoid unnecessary client-side JavaScript.
- Use route metadata with useful titles and descriptions.
- Add canonical/social metadata when production domain details are available.
- Use structured data only when the underlying business/product information is verified.
- Lazy-load below-the-fold imagery through Next.js defaults.
- Keep hero imagery appropriately compressed and sized.

## 13. Validation Before Handoff

Run the relevant commands exposed by `package.json`, typically:

```bash
npm run lint
npm run build
```

Also verify:

- No `.ts` or `.tsx` application files were introduced.
- All routes render without console/runtime errors.
- Remote image hosts are explicitly configured.
- Images have dimensions/fill containers, `sizes`, and useful alt text.
- Mobile and desktop layouts are coherent.
- Keyboard focus and reduced-motion behavior work.
- Partnership copy is prominent and factually restrained.
- No unverified business details or product claims were added.

If a check cannot run because setup or credentials are missing, report that clearly rather than claiming success.

## 14. Agent Workflow

1. Inspect existing files and conventions before changing code.
2. Preserve compatible work already present.
3. Make the smallest coherent set of changes that fully addresses the request.
4. Reuse the architecture and components defined here.
5. Validate in proportion to the change.
6. Summarize what changed, what was verified, and any remaining placeholder data.

