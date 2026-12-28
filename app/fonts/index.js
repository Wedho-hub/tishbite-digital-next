import localFont from "next/font/local";

// Every font is stored in this folder so a build never has to download
// anything (next/font/google fetches from Google on each build, and a failed
// download fails the whole deploy). The files are Google Fonts' own subsets.
//
// next/font/local has no `subsets` option, so each character set is its own
// localFont() limited by `unicode-range`: browsers only download the ones a
// page really uses. app/globals.css joins them back into one variable per
// typeface (--font-inter and so on), which is what components should use.

const montserratLatin = localFont({
  src: [
    { path: "./montserrat-latin.woff2", weight: "400", style: "normal" },
    { path: "./montserrat-latin.woff2", weight: "600", style: "normal" },
    { path: "./montserrat-latin.woff2", weight: "700", style: "normal" },
    { path: "./montserrat-latin.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-montserrat-latin",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+??, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const montserratLatinExt = localFont({
  src: [
    { path: "./montserrat-latin-ext.woff2", weight: "400", style: "normal" },
    { path: "./montserrat-latin-ext.woff2", weight: "600", style: "normal" },
    { path: "./montserrat-latin-ext.woff2", weight: "700", style: "normal" },
    { path: "./montserrat-latin-ext.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-montserrat-latin-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const interLatin = localFont({
  src: [
    { path: "./inter-latin.woff2", weight: "400", style: "normal" },
    { path: "./inter-latin.woff2", weight: "500", style: "normal" },
    { path: "./inter-latin.woff2", weight: "600", style: "normal" },
    { path: "./inter-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter-latin",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+??, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const interLatinExt = localFont({
  src: [
    { path: "./inter-latin-ext.woff2", weight: "400", style: "normal" },
    { path: "./inter-latin-ext.woff2", weight: "500", style: "normal" },
    { path: "./inter-latin-ext.woff2", weight: "600", style: "normal" },
    { path: "./inter-latin-ext.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter-latin-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const interGreek = localFont({
  src: [
    { path: "./inter-greek.woff2", weight: "400", style: "normal" },
    { path: "./inter-greek.woff2", weight: "500", style: "normal" },
    { path: "./inter-greek.woff2", weight: "600", style: "normal" },
    { path: "./inter-greek.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter-greek",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+370-377, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3FF",
    },
  ],
});

const interGreekExt = localFont({
  src: [
    { path: "./inter-greek-ext.woff2", weight: "400", style: "normal" },
    { path: "./inter-greek-ext.woff2", weight: "500", style: "normal" },
    { path: "./inter-greek-ext.woff2", weight: "600", style: "normal" },
    { path: "./inter-greek-ext.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter-greek-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1F??",
    },
  ],
});

const frauncesLatin = localFont({
  src: [
    { path: "./fraunces-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fraunces-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces-latin",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+??, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const frauncesLatinExt = localFont({
  src: [
    { path: "./fraunces-latin-ext.woff2", weight: "100 900", style: "normal" },
    { path: "./fraunces-latin-ext-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces-latin-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const sourceSerifLatin = localFont({
  src: [
    { path: "./source-serif-latin.woff2", weight: "200 900", style: "normal" },
    { path: "./source-serif-latin-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-source-serif-latin",
  display: "swap",
  preload: true,
  adjustFontFallback: "Times New Roman",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+??, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const sourceSerifLatinExt = localFont({
  src: [
    { path: "./source-serif-latin-ext.woff2", weight: "200 900", style: "normal" },
    { path: "./source-serif-latin-ext-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-source-serif-latin-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+100-2BA, U+2BD-2C5, U+2C7-2CC, U+2CE-2D7, U+2DD-2FF, U+304, U+308, U+329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const sourceSerifGreek = localFont({
  src: [
    { path: "./source-serif-greek.woff2", weight: "200 900", style: "normal" },
    { path: "./source-serif-greek-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-source-serif-greek",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+370-377, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3FF",
    },
  ],
});

const notoHebrewHebrew = localFont({
  src: [
    { path: "./noto-hebrew-hebrew.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-noto-hebrew-hebrew",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+307-308, U+590-5FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F",
    },
  ],
});

const notoGreekGreek = localFont({
  src: [
    { path: "./noto-greek-greek.woff2", weight: "100 900", style: "normal" },
    { path: "./noto-greek-greek-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-noto-greek-greek",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+370-377, U+37A-37F, U+384-38A, U+38C, U+38E-3A1, U+3A3-3FF",
    },
  ],
});

const notoGreekGreekExt = localFont({
  src: [
    { path: "./noto-greek-greek-ext.woff2", weight: "100 900", style: "normal" },
    { path: "./noto-greek-greek-ext-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-noto-greek-greek-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+1F??",
    },
  ],
});

export const spaceGroteskLatin = localFont({
  src: [
    { path: "./space-grotesk-latin.woff2", weight: "500", style: "normal" },
    { path: "./space-grotesk-latin.woff2", weight: "600", style: "normal" },
    { path: "./space-grotesk-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+??, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+304, U+308, U+329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Goes on <html> in app/layout.js.
export const fontVariables = [
  montserratLatin,
  montserratLatinExt,
  interLatin,
  interLatinExt,
  interGreek,
  interGreekExt,
  frauncesLatin,
  frauncesLatinExt,
  sourceSerifLatin,
  sourceSerifLatinExt,
  sourceSerifGreek,
  notoHebrewHebrew,
  notoGreekGreek,
  notoGreekGreekExt,
]
  .map((font) => font.variable)
  .join(" ");
