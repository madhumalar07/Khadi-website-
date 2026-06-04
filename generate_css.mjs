import fs from 'fs';

const config = {
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-background": "#2b1613",
              "surface-container-high": "#ffe2dd",
              "inverse-primary": "#f4bb92",
              "on-primary-container": "#ffe3d1",
              "on-tertiary-container": "#ffe5ba",
              "surface-tint": "#805533",
              "secondary": "#7a582f",
              "on-surface": "#2b1613",
              "surface-bright": "#fff8f6",
              "on-secondary-fixed": "#2b1700",
              "on-error": "#ffffff",
              "surface-variant": "#ffdad4",
              "inverse-surface": "#422a26",
              "tertiary-fixed": "#ffdea6",
              "secondary-container": "#fecf9d",
              "secondary-fixed-dim": "#ecbe8e",
              "on-primary-fixed-variant": "#653d1e",
              "on-secondary-fixed-variant": "#5f401a",
              "inverse-on-surface": "#ffedea",
              "primary-fixed": "#ffdcc5",
              "outline": "#83746b",
              "background": "#fff8f6",
              "error": "#ba1a1a",
              "on-error-container": "#93000a",
              "primary-fixed-dim": "#f4bb92",
              "error-container": "#ffdad6",
              "tertiary": "#694b00",
              "primary-container": "#8b5e3c",
              "surface-container-low": "#fff0ee",
              "on-secondary-container": "#79562e",
              "surface": "#fff8f6",
              "on-tertiary-fixed-variant": "#5d4200",
              "surface-dim": "#f8d1cb",
              "tertiary-container": "#866211",
              "primary": "#6f4627",
              "on-primary-fixed": "#301400",
              "tertiary-fixed-dim": "#eec068",
              "outline-variant": "#d5c3b8",
              "on-tertiary": "#ffffff",
              "on-secondary": "#ffffff",
              "surface-container": "#ffe9e5",
              "on-surface-variant": "#51443c",
              "secondary-fixed": "#ffddba",
              "on-primary": "#ffffff",
              "surface-container-highest": "#ffdad4",
              "surface-container-lowest": "#ffffff",
              "on-tertiary-fixed": "#271900"
      },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      "spacing": {
              "gutter": "24px",
              "container-max": "1280px",
              "section-gap": "80px",
              "margin-mobile": "16px",
              "unit": "8px",
              "margin-desktop": "64px"
      },
      "fontFamily": {
              "accent-italic": [
                      "Literata"
              ],
              "display-lg": [
                      "Playfair Display"
              ],
              "headline-lg": [
                      "Playfair Display"
              ],
              "body-lg": [
                      "Nunito Sans"
              ],
              "body-md": [
                      "Nunito Sans"
              ],
              "label-md": [
                      "Nunito Sans"
              ],
              "headline-md": [
                      "Playfair Display"
              ],
              "headline-lg-mobile": [
                      "Playfair Display"
              ]
      },
      "fontSize": {
              "accent-italic": [
                      "18px",
                      {
                              "lineHeight": "1.5",
                              "fontWeight": "400"
                      }
              ],
              "display-lg": [
                      "48px",
                      {
                              "lineHeight": "1.1",
                              "letterSpacing": "-0.02em",
                              "fontWeight": "700"
                      }
              ],
              "headline-lg": [
                      "32px",
                      {
                              "lineHeight": "1.2",
                              "fontWeight": "600"
                      }
              ],
              "body-lg": [
                      "18px",
                      {
                              "lineHeight": "1.6",
                              "fontWeight": "400"
                      }
              ],
              "body-md": [
                      "16px",
                      {
                              "lineHeight": "1.5",
                              "fontWeight": "400"
                      }
              ],
              "label-md": [
                      "14px",
                      {
                              "lineHeight": "1.4",
                              "letterSpacing": "0.05em",
                              "fontWeight": "600"
                      }
              ],
              "headline-md": [
                      "24px",
                      {
                              "lineHeight": "1.3",
                              "fontWeight": "500"
                      }
              ],
              "headline-lg-mobile": [
                      "28px",
                      {
                              "lineHeight": "1.2",
                              "fontWeight": "600"
                      }
              ]
      }
  }
};

let css = `@import "tailwindcss";
@import "tailwindcss/plugin";

@theme {
`;

for (const [k, v] of Object.entries(config.theme.extend.colors)) {
  css += `  --color-${k}: ${v};\n`;
}

for (const [k, v] of Object.entries(config.theme.extend.borderRadius)) {
  const name = k === 'DEFAULT' ? '--radius' : `--radius-${k}`;
  css += `  ${name}: ${v};\n`;
}

for (const [k, v] of Object.entries(config.theme.extend.spacing)) {
  css += `  --spacing-${k}: ${v};\n`;
}

for (const [k, v] of Object.entries(config.theme.extend.fontFamily)) {
  css += `  --font-${k}: ${v.join(', ')};\n`;
}

for (const [k, v] of Object.entries(config.theme.extend.fontSize)) {
  css += `  --text-${k}: ${v[0]};\n`;
  if (v[1]) {
    if (v[1].lineHeight) css += `  --text-${k}--line-height: ${v[1].lineHeight};\n`;
    if (v[1].letterSpacing) css += `  --text-${k}--letter-spacing: ${v[1].letterSpacing};\n`;
    if (v[1].fontWeight) css += `  --text-${k}--font-weight: ${v[1].fontWeight};\n`;
  }
}

css += `}

body {
    background-color: #FAF7F2;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E");
    font-family: var(--font-body-md), sans-serif;
}
`;

fs.writeFileSync('c:/Users/madhu/Videos/moives/khadi/app/globals.css', css);
console.log('Done!');
