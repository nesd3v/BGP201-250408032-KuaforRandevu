import { Platform, ViewStyle } from 'react-native';

// Koyu lüks tema: lacivert zemin, sıcak altın vurgu, büyük serif başlıklar.

export const COLORS = {
  primary: '#C9A96E', // altın (ana buton, aktif sekme)
  primaryLight: '#1E2A40', // seçili zemin tonu
  accent: '#C9A96E', // altın vurgu
  onPrimary: '#0F1724', // altın üstündeki yazı
  background: '#0F1724', // gece lacivertı
  card: '#172234',
  text: '#F4EFE6', // kırık beyaz
  textLight: '#9AA3B2',
  border: '#2A3650',
  white: '#FFFFFF',
  success: '#7FBF9A',
  successLight: '#1B3328',
  danger: '#D9776B',
  dangerLight: '#3A2020',
  yellow: '#C9A96E',
  pink: '#172234',
  lime: '#172234',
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

// Serif başlıklar için sistem fontu
export const FONTS = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }) as string,
} as const;

export const RADIUS = {
  sm: 4,
  md: 4,
  lg: 6,
  pill: 999,
} as const;

export const SHADOW: { card: ViewStyle } = {
  card: {},
};
