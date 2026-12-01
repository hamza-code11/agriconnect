

// ============================================
// THEME TYPE
// ============================================

export type Theme = {
  // Backgrounds
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  bgCard: string;
  bgInput: string;

  // Gradients
  bgGradient: [string, string, ...string[]];
  bgGradientLocations: [number, number, ...number[]];
  bgGradientAngle: number;

  // Text
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textLight: string;

  // Borders
  borderColor: string;
  borderLight: string;
  borderFocus: string;

  // Brand colors
  accentPrimary: string;
  accentPrimaryDark: string;
  accentPrimaryLight: string;
  accentSecondary: string;
  accentTertiary: string;
  accentUltraLight: string;
  accentGradient: [string, string, ...string[]];

  // Status colors
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  danger: string;
  dangerLight: string;

  // Spacing
  spacingXs: number;
  spacingSm: number;
  spacingMd: number;
  spacingLg: number;
  spacingXl: number;

  // Radius
  radiusSm: number;
  radiusMd: number;
  radiusLg: number;
  radiusXl: number;
  radiusFull: number;

  // Font families
  light: string;
  regular: string;
  medium: string;
  semiBold: string;
  bold: string;
  extraBold: string;

  // Font sizes
  fontXs: number;
  fontSm: number;
  fontMd: number;
  fontLg: number;
  fontXl: number;
  font2Xl: number;
  font3Xl: number;
  font4Xl: number;

  // Images ke upar text hamesha white aur overlay hamesha dark chahiye, chahe light mode ho ya dark.
  textOnImage: string;
  overlayDark: string;
};

// ============================================
// FONT FAMILIES
// ============================================

export const appFonts = {
  light: "PlusJakartaSans_300Light",
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semiBold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
  extraBold: "PlusJakartaSans_800ExtraBold",
};

// ============================================
// LIGHT THEME
// ============================================

export const lightTheme: Theme = {
  // Backgrounds
  bgPrimary: "#F6F9F3",
  bgSecondary: "#EDF5E9",
  bgTertiary: "#E1EEDB",
  bgCard: "#FFFFFF",
  bgInput: "#F9FBF7",

  // Gradients
  bgGradient: ["#F6F9F3", "#EAF5E5", "#DDEFD4"],
  bgGradientLocations: [0, 0.6, 1],
  bgGradientAngle: 135,

  // Text
  textPrimary: "#202820",
  textSecondary: "#697569",
  textMuted: "#929D8E",
  textLight: "#AAB5A5",

  // Borders
  borderColor: "#E1E9DD",
  borderLight: "#EDF2E9",
  borderFocus: "#27851F",

  // Brand colors
  accentPrimary: "#27851F",
  accentPrimaryDark: "#185C19",
  accentPrimaryLight: "#79B957",
  accentSecondary: "#A4D58A",
  accentTertiary: "#C9E5B9",
  accentUltraLight: "#EAF5E5",
  accentGradient: ["#185C19", "#27851F", "#79B957"],

  // Status colors
  success: "#27851F",
  successLight: "#E5F4DF",
  warning: "#D99428",
  warningLight: "#FFF3DB",
  danger: "#DC4545",
  dangerLight: "#FCE8E8",

  // Spacing
  spacingXs: 4,
  spacingSm: 8,
  spacingMd: 16,
  spacingLg: 24,
  spacingXl: 32,

  // Radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 22,
  radiusFull: 9999,

  // Fonts
  ...appFonts,

  // Font sizes
  fontXs: 11,
  fontSm: 13,
  fontMd: 15,
  fontLg: 18,
  fontXl: 20,
  font2Xl: 24,
  font3Xl: 28,
  font4Xl: 32,

  // lightTheme aur darkTheme dono me
  textOnImage: "#FFFFFF",
  overlayDark: "#000000",
};

// ============================================
// DARK THEME
// ============================================

export const darkTheme: Theme = {
  // Backgrounds
  bgPrimary: "#101A12",
  bgSecondary: "#17251A",
  bgTertiary: "#203524",
  bgCard: "#1B2A1E",
  bgInput: "#203024",

  // Gradients
  bgGradient: ["#17251A", "#101A12", "#0B120D"],
  bgGradientLocations: [0, 0.6, 1],
  bgGradientAngle: 135,

  // Text
  textPrimary: "#F0F5ED",
  textSecondary: "#B6C5B1",
  textMuted: "#8FA18A",
  textLight: "#71856C",

  // Borders
  borderColor: "#304533",
  borderLight: "#26392A",
  borderFocus: "#79B957",

  // Brand colors
  accentPrimary: "#79B957",
  accentPrimaryDark: "#A4D58A",
  accentPrimaryLight: "#9BCB7A",
  accentSecondary: "#B5D99F",
  accentTertiary: "#385A37",
  accentUltraLight: "#203B25",
  accentGradient: ["#185C19", "#27851F", "#79B957"],

  // Status colors
  success: "#79B957",
  successLight: "#203B25",
  warning: "#F0B84B",
  warningLight: "#44351B",
  danger: "#F07878",
  dangerLight: "#432424",

  // Spacing
  spacingXs: 4,
  spacingSm: 8,
  spacingMd: 16,
  spacingLg: 24,
  spacingXl: 32,

  // Radius
  radiusSm: 8,
  radiusMd: 12,
  radiusLg: 16,
  radiusXl: 22,
  radiusFull: 9999,

  // Fonts
  ...appFonts,

  // Font sizes
  fontXs: 11,
  fontSm: 13,
  fontMd: 15,
  fontLg: 18,
  fontXl: 20,
  font2Xl: 24,
  font3Xl: 28,
  font4Xl: 32,

  // lightTheme aur darkTheme dono me
  textOnImage: "#FFFFFF",
  overlayDark: "#000000",
};
