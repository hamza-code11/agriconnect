
import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";

const roles = [
  { title: "Farmer", route: "/(farmer)/(tabs)" as const },
  { title: "Labour", route: "/(labour)/(tabs)" as const },
  { title: "Machinery", route: "/(machinery)/(tabs)" as const },
  { title: "Buyer", route: "/(buyer)/(tabs)" as const },
];

export default function Index() {
  const theme = useAppTheme();
  const colorScheme = useColorScheme();
  const styles = createStyles(theme);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />

      <View style={styles.buttonsContainer}>
        {roles.map((role) => (
          <Link key={role.title} href={role.route} asChild>
            <Pressable
              style={({ pressed }) => [
                styles.card,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.cardText}>{role.title}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </SafeAreaView>
  );
}

function createStyles(theme: ReturnType<typeof useAppTheme>) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
      justifyContent: "center",
      paddingHorizontal: theme.spacingLg,
    },

    buttonsContainer: {
      width: "100%",
      gap: theme.spacingLg,
    },

    card: {
      width: "100%",
      height: 76,
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusXl,
      borderWidth: 1,
      borderColor: theme.borderColor,
      alignItems: "center",
      justifyContent: "center",

      shadowColor: "#000000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 5,
    },

    cardText: {
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      color: theme.textPrimary,
    },

    pressed: {
      backgroundColor: theme.accentUltraLight,
      transform: [{ scale: 0.98 }],
      opacity: 0.9,
    },
  });
}

