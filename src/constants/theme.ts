// Uygulamanın ortak renklerini, yazı tiplerini ve boşluklarını belirler.
import { Platform } from 'react-native';

export const COLORS = {
  primary: '#C9A96E',
  accent: '#C9A96E',
  onPrimary: '#0F1724',
  background: '#0F1724',
  card: '#172234',
  text: '#F4EFE6',
  textLight: '#9AA3B2',
  border: '#2A3650',
  success: '#7FBF9A',
  danger: '#D9776B',
} as const;

export const BORDER_WIDTH = 1;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const FONT_SIZES = {
  small: 12,
  body: 15,
  subtitle: 18,
  title: 28,
  hero: 40,
} as const;

export const FONTS = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }) as string,
} as const;

export const RADIUS = {
  sm: 4,
  lg: 6,
  pill: 999,
} as const;
