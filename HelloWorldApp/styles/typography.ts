// styles/typography.ts
import { StyleSheet } from "react-native";

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 32,
};

export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

export const lineHeights = {
  tight: 18,
  normal: 22,
  relaxed: 26,
};

export function getTypography(theme: { text: string; muted: string }) {
  return StyleSheet.create({
    default: {
      color: theme.text,
    },
    title: {
      fontSize: fontSizes.xl,
      fontWeight: fontWeights.semibold,
      color: theme.text,
    },
    subtitle: {
      fontSize: fontSizes.lg,
      fontWeight: fontWeights.medium,
      color: theme.text,
      opacity: 0.9,
    },
    body: {
      fontSize: fontSizes.md,
      fontWeight: fontWeights.regular,
      color: theme.text,
      lineHeight: lineHeights.normal,
    },
    caption: {
      fontSize: fontSizes.sm,
      fontWeight: fontWeights.regular,
      color: theme.muted,
    },
  });
}
