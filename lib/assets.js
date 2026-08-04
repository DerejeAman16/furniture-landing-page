const unsplash = (id, width = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=88`;

export const images = {
  hero: {
    src: unsplash("1600210492486-724fe5c67fb0", 2200),
    alt: "Elegant contemporary living room in warm neutral tones",
  },
  living: {
    src: unsplash("1555041469-a586c61ea9bc"),
    alt: "Layered luxury living space with plush seating",
  },
  dining: {
    src: unsplash("1617806118233-18e1de247200"),
    alt: "Refined dining room with a sculptural table and chairs",
  },
  bedroom: {
    src: unsplash("1616486338812-3dadae4b4ace"),
    alt: "Serene bedroom styled with soft neutral textures",
  },
  ashleyRoom: {
    src: unsplash("1600566753086-00f18fb6b3ea", 2000),
    alt: "Sophisticated living room featuring coordinated furniture",
  },
  detail: {
    src: unsplash("1618221195710-dd6b41faaea6"),
    alt: "Close view of a curated neutral interior",
  },
  lounge: {
    src: unsplash("1600607687939-ce8a6c25118c"),
    alt: "Bright lounge with modern furniture and natural materials",
  },
  decor: {
    src: unsplash("1615874694520-474822394e73"),
    alt: "Curated home décor arranged on a console",
  },
  showroom: {
    src: unsplash("1600607688969-a5bfcd646154", 2000),
    alt: "Spacious premium furniture showroom interior",
  },
  story: {
    src: unsplash("1600566753190-17f0baa2a6c3", 2000),
    alt: "Warm, artfully composed contemporary home interior",
  },
};

export function getImage(key) {
  return images[key] || images.hero;
}
