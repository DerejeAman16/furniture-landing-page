# Yusra Home

A premium, editorial website for Yusra Home, a luxury furniture and interior décor brand serving the Ethiopian market. The experience introduces the brand, presents curated furniture collections, highlights Yusra Home's official Ashley Furniture partnership in Ethiopia, and guides visitors toward the Addis Ababa showroom.

## Features

- Responsive, mobile-first landing page
- Furniture catalog organized by room and category
- Dedicated Ashley Furniture partnership story
- Brand story and design philosophy pages
- Addis Ababa showroom information and visit call to action
- Accessible contact form and responsive navigation
- Purposeful Framer Motion and GSAP interactions
- Optimized content imagery through Next.js Image

## Technology

- [Next.js 14](https://nextjs.org/) with the App Router
- React 18
- JavaScript
- Tailwind CSS
- Framer Motion
- GSAP
- Lucide React

## Getting started

### Requirements

- Node.js 18.17 or newer
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/DerejeAman16/furniture-landing-page.git
cd furniture-landing-page
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available commands

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Run the production build
npm run lint   # Run Next.js linting
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Brand introduction, collections, partnership, and showroom highlights |
| `/catalog` | Furniture collection and category presentation |
| `/partnerships` | Ashley Furniture partnership story |
| `/about` | Yusra Home story, values, and design approach |
| `/showroom` | Addis Ababa showroom and visit information |
| `/contact` | Customer inquiry form and contact methods |

## Project structure

```text
app/          Route pages, layout, metadata, and global styles
components/   Reusable page sections and interface components
lib/          Shared content, navigation, and asset definitions
public/       Local images and other static assets
```

## Content and assets

Shared navigation, collection content, and other reusable data live in `lib/`. Image references are centralized in `lib/assets.js` so assets can be replaced without rewriting presentation components.

Showroom contact details, opening hours, and other unverified business information should remain clearly marked placeholders until confirmed. Only licensed or approved brand and product imagery should be used in production.

## Partnership note

Yusra Home is presented as an official Ashley Furniture partner in Ethiopia. This project maintains a distinct Yusra Home identity and does not claim unsupported exclusivity, pricing, availability, warranties, or delivery terms.

## License

No open-source license has been specified. All brand content and imagery remain the property of their respective owners.
