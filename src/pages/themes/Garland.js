// The same file is used by the website (components/Garland.js) and the admin
// theme form (src/pages/themes/Garland.js). Change both together.
import React from "react";
import styles from "./garland.module.css";

const DEFAULT_TEXT = "HAPPY NEW YEAR";

const SPEEDS = { slow: 1.7, normal: 1, fast: 0.55 };

const pickHex = (value, fallback) =>
  /^#[0-9a-f]{6}/i.test(value || "") ? value : fallback;

// Shade of a hex colour: amount > 0 blends to white, < 0 blends to black.
const shade = (hex, amount) => {
  const target = amount > 0 ? 255 : 0;
  const channels = [1, 3, 5].map((i) => {
    const value = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(value + (target - value) * Math.abs(amount));
  });
  return `rgb(${channels.join(",")})`;
};

const pickNumber = (value, min, max, fallback) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

const ORNAMENTS = {
  star: (color) => (
    <path d="M0,-6 L1.5,-1.5 L6,0 L1.5,1.5 L0,6 L-1.5,1.5 L-6,0 L-1.5,-1.5 Z" fill={color} />
  ),
  coin: (color) => (
    <>
      <circle r="5.5" fill={color} stroke={shade(color, -0.35)} />
      <path d="M-2.2,-2.8 H2.2 M-2.2,-0.9 H2.2 M-0.8,-2.8 C2.4,-2.8 2,0.9 -1.8,0.6 L1.4,3.4" fill="none" stroke={shade(color, -0.6)} strokeWidth="0.9" />
    </>
  ),
  diya: (color) => (
    <>
      <path d="M0,-7 C3,-3.5 2,-0.5 0,-0.5 C-2,-0.5 -3,-3.5 0,-7 Z" fill="#FFC94D" />
      <path d="M-6.5,0 H6.5 C5.5,4.5 3,5.5 0,5.5 C-3,5.5 -5.5,4.5 -6.5,0 Z" fill={color} />
    </>
  ),
  heart: (color) => (
    <path d="M0,5 C-7,0 -5.5,-5 -2.6,-5 C-1,-5 0,-3.6 0,-2.8 C0,-3.6 1,-5 2.6,-5 C5.5,-5 7,0 0,5 Z" fill={color} />
  ),
};

const Charm = ({ x, y, color, thread, delay, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={styles.charm} style={{ animationDelay: `${delay}s` }}>
      <line y2="7" stroke={thread} strokeWidth="1" />
      {/* Dark side, bright rim, then the face. */}
      <text y="23.5" fill={shade(color, -0.55)} stroke={shade(color, -0.55)} strokeWidth="3.4">{children}</text>
      <text y="22" fill={color} stroke={color} strokeWidth="2.6">{children}</text>
      <text y="22" fill="url(#garland-face)">{children}</text>
    </g>
  </g>
);

const IMAGE_FITS = {
  repeat: { backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" },
  stretch: { backgroundSize: "100% 100%", backgroundRepeat: "no-repeat" },
  once: { backgroundSize: "contain", backgroundRepeat: "no-repeat" },
};

// An uploaded picture used as the whole garland.
const ImageGarland = ({ url, decorations: d, background }) => (
  <div
    aria-hidden="true"
    className={`${styles.garland} ${d.garlandAnimate === false ? styles.still : ""}`}
    style={{
      height: pickNumber(d.garlandImageHeight, 30, 200, 70),
      background,
      "--garland-speed": SPEEDS[d.garlandSpeed] || 1,
    }}
  >
    <div
      className={styles.picture}
      style={{
        backgroundImage: `url("${url.replace(/["\\\n]/g, (c) => encodeURIComponent(c))}")`,
        ...(IMAGE_FITS[d.garlandImageFit] || IMAGE_FITS.repeat),
      }}
    />
  </div>
);

// Every setting comes from the theme's `decorations`; the fallbacks cover
// themes saved before a setting existed.
function DesignedGarland({ decorations: d, primaryColor, background }) {
  const letters = [...(d.garlandText?.trim() || DEFAULT_TEXT).slice(0, 14)];
  const color = pickHex(d.garlandColor, "#E3B14F");
  const threadColor = pickHex(d.garlandThreadColor, shade(color, -0.14));
  const ornamentColor = pickHex(d.garlandOrnamentColor, color);
  const accentColor = pickHex(d.garlandAccentColor, primaryColor);

  const height = pickNumber(d.garlandHeight, 30, 90, 40);
  const dip = pickNumber(d.garlandDip, 0, 24, 9);
  const spacing = pickNumber(d.garlandSpacing, 22, 44, 26);
  const perSide = pickNumber(d.garlandOrnamentCount, 0, 5, 2);
  const ornamentScale = pickNumber(d.garlandOrnamentSize, 50, 160, 100) / 100;

  const imageUrl = d.garlandOrnament === "image" ? d.garlandImage?.[0]?.url : "";
  const drawOrnament = imageUrl
    ? () => <image href={imageUrl} x="-8" y="-8" width="16" height="16" />
    : d.garlandOrnament === "none"
      ? null
      : ORNAMENTS[d.garlandOrnament] || ORNAMENTS.star;

  // One loop of thread: a knot, ornaments, the text, ornaments.
  const side = 37 * (perSide + 1);
  const width = side * 2 + (letters.length - 1) * spacing;
  const viewHeight = 31 + dip;
  const scale = height / viewHeight;
  const loops = Math.ceil(3300 / (width * scale)) | 1; // odd: one text is centred
  const threadY = (x) => 3 + 4 * dip * (x / width) * (1 - x / width);
  const thread = `M0,3 Q${width / 2},${3 + dip * 2} ${width},3`;
  const ornamentXs = [0];
  for (let i = 1; i <= perSide; i += 1) ornamentXs.push(i * 37, width - i * 37);
  ornamentXs.sort((a, b) => a - b);

  return (
    <div
      aria-hidden="true"
      className={`${styles.garland} ${d.garlandAnimate === false ? styles.still : ""}`}
      style={{ height, background, "--garland-speed": SPEEDS[d.garlandSpeed] || 1 }}
    >
      {Array.from({ length: loops }, (_, loop) => (
        <svg
          key={loop}
          width={width * scale}
          height={height}
          viewBox={`0 0 ${width} ${viewHeight}`}
          overflow="visible"
        >
          {loop === 0 && (
            <defs>
              <linearGradient id="garland-face" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0" stopColor={shade(color, 0.7)} />
                <stop offset="0.5" stopColor={shade(color, 0.35)} />
                <stop offset="1" stopColor={shade(color, -0.08)} />
              </linearGradient>
            </defs>
          )}
          <path d={thread} fill="none" stroke={threadColor} strokeWidth="1.4" />
          {d.garlandGlint !== false && (
            <path
              className={styles.glint}
              d={thread}
              stroke={shade(color, 0.75)}
              pathLength="1"
              style={{ animationDelay: `${-loop * 0.7}s` }}
            />
          )}
          {letters.map((letter, i) => {
            const x = side + i * spacing;
            return letter === " " ? null : (
              <Charm
                key={i}
                x={x}
                y={threadY(x)}
                color={color}
                thread={threadColor}
                delay={-(i * 0.45 + loop * 0.3)}
              >
                {letter}
              </Charm>
            );
          })}
          {drawOrnament &&
            ornamentXs.map((x, i) => (
              <g
                key={x}
                transform={`translate(${x} ${threadY(x) + Math.max(i ? 7 : 4, 8 * ornamentScale - 3)}) scale(${ornamentScale})`}
              >
                <g
                  className={styles.ornament}
                  style={{ animationDelay: `${-(i * 0.6 + loop * 0.4)}s` }}
                >
                  {drawOrnament(i % 2 ? accentColor : ornamentColor)}
                </g>
              </g>
            ))}
        </svg>
      ))}
    </div>
  );
}

// heroColor: the hero section is painted with the theme's --dark-bg.
export default function Garland({
  decorations = {},
  primaryColor = "#79CA00",
  heroColor = "var(--dark-bg)",
}) {
  const url =
    decorations.garlandType === "image" ? decorations.garlandPicture?.[0]?.url : "";
  const background =
    decorations.garlandMatchHero === false
      ? pickHex(decorations.garlandBg, heroColor)
      : heroColor;
  return url ? (
    <ImageGarland url={url} decorations={decorations} background={background} />
  ) : (
    <DesignedGarland
      decorations={decorations}
      primaryColor={primaryColor}
      background={background}
    />
  );
}
