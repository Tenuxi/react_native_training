import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useTheme } from "../styles/theme";
import { getTypography } from "../styles/typography";

export default function Index() {
  const { theme, toggleTheme } = useTheme();
  const typography = getTypography(theme);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
      ]}
    >
      <Text style={typography.title}>
        {theme.mode === "dark" ? "🌙 Tumma tila" : "☀️ Vaalea tila"}
      </Text>
      <Text style={typography.body}>
        Tämä teema vaihtuu napista ja säilyy myös sovelluksen uudelleenkäynnistyksen jälkeen.
      </Text>
      <View style={{ marginTop: 20 }}>
        <Button
          title={`Vaihda ${theme.mode === "dark" ? "vaaleaan" : "tumman"} tilaan`}
          color={theme.accent}
          onPress={toggleTheme}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
});
