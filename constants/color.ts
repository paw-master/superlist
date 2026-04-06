/**
 * Color organization:
 * 1. Shade ramps: `primaryShades` … `neutralShades` (100 = darkest … 950 = lightest).
 * 2. `brand` — Oceanic Obsidian anchor hexes (swatch cards).
 * 3. `oceanicLight` / `oceanicDark` — style-guide UI tokens per theme (see `oceanic`).
 * 4. `ColorThemeLight` / `ColorThemeDark` — app-wide tokens via `useColorTheme()`.
 *
 * Purpose comments use JSDoc above each token, or inline notes on literal hex rows.
 * Trailing `// #RRGGBB` only where the value is not a literal hex (color highlighter plugins).
 */

/** Oceanic Obsidian — anchor colors from the style guide (large swatches). */
export const brand = {
  /** Main brand — deep teal */
  primary: "#005F73",
  /** Accent — bright cyan-teal */
  secondary: "#0A9396",
  /** Accent — amber / gold */
  tertiary: "#EE9B00",
  /** Ink / dark canvas — near-black navy */
  neutral: "#001219",
} as const;

/** Primary ramp (black / white ends omitted). */
export const primaryShades = {
  100: "#001F27",
  200: "#003642",
  300: "#004E5F",
  400: "#13677B",
  500: "#378095",
  600: "#378095",
  700: "#6FB5CB",
  800: "#8BD1E8",
  900: "#B2EBFF",
  950: "#DBF5FF",
} as const;

/** Secondary ramp (black / white ends omitted). */
export const secondaryShades = {
  100: "#002021",
  300: "#003738",
  200: "#003738",
  400: "#00696C",
  500: "#008587",
  600: "#28A0A3",
  700: "#28A0A3",
  800: "#6BD7DA",
  900: "#89F3F6",
  950: "#B6FDFF",
} as const;

/** Tertiary ramp (black / white ends omitted). */
export const tertiaryShades = {
  100: "#2A1800",
  200: "#462A00",
  300: "#462A00",
  400: "#845400",
  500: "#A56A00",
  600: "#C88200",
  700: "#EC9A00",
  800: "#FFB95A",
  900: "#FFDDB6",
  950: "#FFEEDD",
} as const;

/** Neutral ramp (black / white ends omitted). */
export const neutralShades = {
  100: "#0A1E25",
  200: "#0A1E25",
  300: "#0A1E25",
  400: "#4E616A",
  500: "#667A83",
  600: "#80949D",
  700: "#9AAEB8",
  800: "#B5CAD3",
  900: "#D1E6F0",
  950: "#DFF4FE",
} as const;

export const palette = {
  primary: primaryShades,
  secondary: secondaryShades,
  tertiary: tertiaryShades,
  neutral: neutralShades,
  red: {
    500: "#DC2626",
    600: "#B91C1C",
  },
} as const;

/**
 * Oceanic Obsidian — **light** poster (pale blue canvas, white cards).
 * Primary CTA = solid `#005F73` + **white** label (`onPrimary`).
 */
export const oceanicLight = {
  /** Page / board background — pale icy blue */
  canvas: neutralShades[950], // #DFF4FE
  /** Card / panel surface */
  surface: "#FFFFFF",

  /** Headline — dark neutral */
  textPrimary: brand.neutral, // #001219
  /** Body — dark cool gray (slate) */
  textBody: neutralShades[400], // #4E616A
  /** Label / caption — mid neutral */
  textLabel: neutralShades[500], // #667A83

  /** Primary button — filled dark teal */
  primaryButtonBackground: brand.primary, // #005F73
  /** Text & icons on primary fill */
  onPrimary: "#FFFFFF",

  /** Secondary button — light blue-gray surface, dark teal label */
  secondaryButtonBackground: neutralShades[900], // #D1E6F0
  secondaryButtonForeground: brand.primary, // #005F73

  /** Inverted — dark canvas, white label */
  invertedButtonBackground: brand.neutral, // #001219
  invertedButtonForeground: "#FFFFFF",

  /** Outlined — white fill, dark border & text */
  outlinedButtonBackground: "#FFFFFF",
  outlinedButtonBorder: brand.neutral, // #001219
  outlinedButtonForeground: brand.neutral, // #001219

  /** Progress / meters */
  progressPrimary: brand.primary, // #005F73
  progressSecondary: brand.secondary, // #0A9396
  progressTertiary: tertiaryShades[400], // #845400

  /** Search field — field bg & placeholder */
  searchBackground: neutralShades[900], // #D1E6F0
  searchPlaceholder: neutralShades[500], // #667A83

  /** Nav — active pill: solid primary + white icon */
  navActiveBackground: brand.primary, // #005F73
  navActiveForeground: "#FFFFFF",
  navInactiveForeground: brand.neutral, // #001219

  /** FAB — dark amber + white icon */
  fabTertiaryBackground: tertiaryShades[400], // #845400
  fabTertiaryForeground: "#FFFFFF",
  /** “Label” / primary FAB */
  fabPrimaryBackground: brand.primary, // #005F73
  fabPrimaryForeground: "#FFFFFF",

  /** Destructive (e.g. trash icon chip) — not part of brand ramps */
  destructiveBackground: palette.red[600], // #B91C1C
  destructiveForeground: "#FFFFFF",

  /** Muted surfaces — low-contrast primary tint */
  mutedSurface: primaryShades[950], // #DBF5FF
} as const;

/**
 * Oceanic Obsidian — **dark** poster (deep `#001219` canvas, light CTAs).
 * Primary CTA used light teal fill + dark ink; solid primary for accents.
 */
export const oceanicDark = {
  /** App canvas — deep navy */
  canvas: brand.neutral, // #001219

  /** Primary typography on dark — white */
  textPrimary: "#FFFFFF",
  /** Body on dark — very light icy blue */
  textBody: neutralShades[900], // #D1E6F0
  /** Labels — palest ice */
  textLabel: neutralShades[950], // #DFF4FE

  /** Primary CTA — light sky teal pill */
  primaryButtonBackground: primaryShades[800], // #8BD1E8
  /** Text on light teal fill — dark ink */
  onPrimaryLightFill: brand.neutral, // #001219

  /** Soft / inverted CTA — palest primary tint */
  softButtonBackground: primaryShades[950], // #DBF5FF
  softButtonForeground: brand.neutral, // #001219

  /** Outlined — icy border & label */
  outlinePrimaryBorder: primaryShades[900], // #B2EBFF
  outlinePrimaryForeground: primaryShades[900], // #B2EBFF

  /** Solid primary block — deep teal */
  primarySolid: brand.primary, // #005F73
  /** On solid primary */
  onPrimarySolid: "#FFFFFF",

  /** Progress / meters */
  progressPrimary: primaryShades[500], // #378095
  progressSecondary: secondaryShades[500], // #008587
  progressTertiary: tertiaryShades[500], // #A56A00

  /** Nav chips — muted light end of each ramp */
  navChipPrimary: primaryShades[900], // #B2EBFF
  navChipSecondary: secondaryShades[900], // #89F3F6
  navChipTertiary: tertiaryShades[900], // #FFDDB6

  /** FAB — dark amber */
  fabTertiaryBackground: tertiaryShades[400], // #845400
  fabTertiaryForeground: "#FFFFFF",
  /** FAB — solid primary */
  fabPrimaryBackground: brand.primary, // #005F73
  fabPrimaryForeground: "#FFFFFF",

  /** Muted icon backplates */
  mutedPrimary: primaryShades[900], // #B2EBFF
  mutedSecondary: secondaryShades[900], // #89F3F6
  mutedTertiary: tertiaryShades[900], // #FFDDB6
} as const;

/** Grouped access: `oceanic.light`, `oceanic.dark`. */
export const oceanic = {
  light: oceanicLight,
  dark: oceanicDark,
} as const;

/** Semantic roles consumed by the app (generic theme hook). */
export interface ColorTheme {
  primary: string;
  primaryMuted: string;
  onPrimary: string;
  secondary: string;
  tertiary: string;
  neutral: string;
  background: string;
  paper: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  borderFocus: string;
  error: string;
}

export const ColorThemeLight: ColorTheme = {
  /** Main brand */
  primary: brand.primary, // #005F73
  /** Tinted surfaces / chips */
  primaryMuted: primaryShades[900], // #B2EBFF
  /** On solid primary buttons */
  onPrimary: "#FFFFFF",
  /** Secondary accent */
  secondary: brand.secondary, // #0A9396
  /** Tertiary accent */
  tertiary: brand.tertiary, // #EE9B00
  /** Dark ink / neutral anchor */
  neutral: brand.neutral, // #001219
  /** Page background */
  background: oceanicLight.canvas, // #DFF4FE
  paper: neutralShades[800], // #0A1E25
  /** Cards / sheets */
  surface: oceanicLight.surface, // #FFFFFF
  /** Primary text */
  text: oceanicLight.textPrimary, // #001219
  /** Secondary text */
  textSecondary: oceanicLight.textLabel, // #667A83
  /** Borders / dividers */
  border: neutralShades[800], // #B5CAD3
  /** Focus ring */
  borderFocus: brand.primary, // #005F73
  /** Errors / validation */
  error: palette.red[500], // #DC2626
};

export const ColorThemeDark: ColorTheme = {
  /** Main brand */
  primary: brand.primary, // #005F73
  /** Tinted surfaces */
  primaryMuted: primaryShades[900], // #B2EBFF
  /** On solid primary */
  onPrimary: "#FFFFFF",
  /** Secondary accent */
  secondary: brand.secondary, // #0A9396
  /** Tertiary accent */
  tertiary: brand.tertiary, // #EE9B00
  /** Neutral anchor */
  neutral: brand.neutral, // #001219
  /** Page background */
  background: oceanicDark.canvas, // #001219
  paper: neutralShades[100], // #0A1E25
  /** Elevated surfaces */
  surface: primaryShades[200], // #003642
  /** Primary text */
  text: oceanicDark.textPrimary, // #FFFFFF
  /** Secondary text */
  textSecondary: neutralShades[700], // #9AAEB8
  /** Borders */
  border: neutralShades[400], // #4E616A
  /** Focus ring */
  borderFocus: secondaryShades[500], // #008587
  /** Errors */
  error: palette.red[500], // #DC2626
};
