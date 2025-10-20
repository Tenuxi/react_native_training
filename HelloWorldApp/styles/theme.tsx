// styles/theme.ts
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * TypeScript-tyypit
 */
type Theme = {
  mode: "light" | "dark";
  background: string;
  text: string;
  accent: string;
  muted: string;
};

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => Promise<void> | void;
};

/**
 * Teemat
 */
const lightTheme: Theme = {
  mode: "light",
  background: "#f9f9f9",
  text: "#111111",
  accent: "#007AFF",
  muted: "#666666",
};

const darkTheme: Theme = {
  mode: "dark",
  background: "#171717",
  text: "#ffffff",
  accent: "#00ADB5",
  muted: "#aaaaaa",
};

/**
 * Luo konteksti — alustetaan undefinediksi, niin voimme tarkistaa myöhemmin,
 * onko hookkia käytetty oikein komponenttipuussa.
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Provider
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>(systemScheme === "dark" ? darkTheme : lightTheme);

  // Ladataan tallennettu teema tai käytetään järjestelmän asetusta
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem("appTheme");
        if (saved === "dark") setTheme(darkTheme);
        else if (saved === "light") setTheme(lightTheme);
        else if (systemScheme) setTheme(systemScheme === "dark" ? darkTheme : lightTheme);
      } catch (e) {
        // voit halutessasi logittaa virheen
        console.warn("Failed to load theme from storage:", e);
      }
    })();
  }, [systemScheme]);

  // Vaihda teema ja tallenna
  const toggleTheme = async () => {
    try {
      const newTheme = theme.mode === "dark" ? lightTheme : darkTheme;
      setTheme(newTheme);
      await AsyncStorage.setItem("appTheme", newTheme.mode);
    } catch (e) {
      console.warn("Failed to save theme:", e);
    }
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

/**
 * Hook teeman käyttämiseen (heittää virheen, jos hookkia käytetään ilman Provideriä)
 */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
