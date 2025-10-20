// app/_layout.tsx
import React from "react";
import { ThemeProvider } from "../styles/theme";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Slot />
    </ThemeProvider>
  );
}
