export const COLORS = {
  // Brand colors
  ivory: '#FAF9F6',          // Base background color
  nearBlack: '#1F1B1A',      // Primary text and solid background
  gold: '#C5A059',           // Premium accent color (logo, active tab, buttons)
  champagne: '#F3EFE9',      // Light beige (cards, secondary actions)
  mutedBrown: '#8E827B',     // Soft text color
  rose: '#E2D1CC',           // Muted rose accent
  border: '#E5DFD9',         // Thin separators

  // Standard utility colors
  white: '#FFFFFF',
  black: '#000000',
  error: '#AF3F3F',
  success: '#3A7D44',
  overlay: 'rgba(31, 27, 26, 0.4)',
  transparent: 'transparent',
};

export const FONTS = {
  display: 'CormorantGaramond', // Custom serif font loaded at runtime
  body: 'Inter',                 // Custom sans-serif font loaded at runtime
};

export const SHADOWS = {
  goldSoft: {
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 2,
  },
  darkSoft: {
    shadowColor: COLORS.nearBlack,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 3,
  },
  premiumHover: {
    shadowColor: COLORS.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 20,
    elevation: 5,
  }
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const LAYOUT = {
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
  },
  borderWidth: {
    hairline: 0.5,
    thin: 1,
    medium: 2,
  }
};
