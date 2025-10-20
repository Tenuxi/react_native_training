// styles/globalStyles.ts
import { StyleSheet } from "react-native";

export const colors = {
  background: "#171717",
  text: "#fff",
  accent: "#00ADB5",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  text: {
    color: colors.text,
  },
});
