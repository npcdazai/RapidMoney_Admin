// Designs the website can render (the theme's `theme_name`) and the pictures
// that can be replaced in each. The originals are in public/campaigns/<design>.
// Only designs with pictures have page decorations to switch on or off.
// Keep the names and keys in step with:
//   RapidMoney_Backend/src/utils/siteThemes.js
//   RapidMoney_Frontend/components/themes/assets.js
export const SITE_THEMES = {
  default: { label: "Standard", pictures: [] },
  newyear: {
    label: "New Year: Balloons (Cready artwork)",
    pictures: [
      { key: "cluster", label: "Corner Balloons", hint: "Home page top corners. Square, drawn for the top-left corner." },
      { key: "balloon", label: "Hot Air Balloon", hint: "Home page, loan pages and the scroll marker. Tall, 500 × 860." },
      { key: "gifts", label: "Gift Pile", hint: "Home page on wide screens. 420 × 276." },
      { key: "orb-violet", label: "Hanging Bauble 1", hint: "210 × 230." },
      { key: "orb-star", label: "Hanging Star", hint: "Also falls on contact and FAQ pages. 210 × 230." },
      { key: "orb-mirror", label: "Hanging Bauble 2", hint: "210 × 230." },
      { key: "hat", label: "Logo Hat", hint: "Sits on the logo. Square." },
      { key: "gift", label: "Floating Gift", hint: "Bottom-left button. Your picture stays still; the original animates open.", frames: 18 },
      { key: "skyline", label: "City Skyline", hint: "Above the footer. Wide, 2000 × 464." },
    ],
  },
  "newyear-gold": {
    label: "New Year: Black, Green & Gold",
    pictures: [
      { key: "numerals", label: "Gold Year", hint: "Home page greeting and gift card. Shows 2027, so replace it next year. 900 × 420." },
      { key: "bauble-green", label: "Green Bauble", hint: "Hangs at the top left. 210 × 230." },
      { key: "bauble-gold", label: "Gold Bauble", hint: "Hangs at the top right. 210 × 230." },
      { key: "star", label: "Hanging Star", hint: "Both sides on wide screens. 210 × 230." },
      { key: "logo", label: "Logo Star", hint: "Sits on the logo. Square." },
      { key: "garland", label: "Pine Garland", hint: "Page decoration. Repeats sideways, so both ends must meet. 1120 × 364." },
      { key: "gifts", label: "Gift Pile", hint: "Page decoration. 640 × 440." },
      { key: "clock", label: "Midnight Clock", hint: "Page decoration. 330 × 380." },
      { key: "gift", label: "Floating Gift", hint: "Bottom-left button. Your picture stays still; the original animates open.", frames: 18 },
      { key: "skyline", label: "City Skyline", hint: "Above the footer. Wide, 2000 × 464." },
    ],
  },
};

export const hasDecorations = (themeName) =>
  Boolean(SITE_THEMES[themeName]?.pictures.length);

export const originalPicture = (themeName, key) =>
  `${process.env.PUBLIC_URL || ""}/campaigns/${themeName}/${key}.webp`;
