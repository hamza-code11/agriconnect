import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo } from "react";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

export default function MachineryBanner() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Pressable style={styles.banner}>
        <ImageBackground
          source={require("@/assets/images/tractor-banner.png")} 
          style={styles.bgImage}
          imageStyle={{ borderRadius: theme.radiusLg }}
        >
          <LinearGradient
            colors={[theme.accentPrimaryDark, theme.accentPrimary, "transparent"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          >
            <View style={styles.content}>
              <Text style={styles.title}>List Your Machinery</Text>
              <Text style={styles.subtitle}>Earn money by renting your tractors & tools</Text>
              
              <View style={styles.actionRow}>
                <Text style={styles.actionText}>Get Started</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Pressable>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingMd,
    },
    banner: {
      width: "100%",
      height: 140, // Same height as Labour banner
      borderRadius: theme.radiusLg,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    bgImage: {
      width: "100%",
      height: "100%",
    },
    gradient: {
      width: "100%",
      height: "100%",
      borderRadius: theme.radiusLg,
      justifyContent: "center",
      paddingHorizontal: theme.spacingMd,
    },
    content: {
      justifyContent: "center",
      maxWidth: "75%", // Taake text tractor image ko na dhake
    },
    title: {
      color: "#FFFFFF",
      fontFamily: theme.bold, // Labour wale jaisa bold
      fontSize: theme.fontLg,
      marginBottom: 4,
    },
    subtitle: {
      color: "rgba(255,255,255,0.85)", // Halka white text
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      lineHeight: 16,
      marginBottom: theme.spacingSm,
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    actionText: {
      color: "#FFFFFF",
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
  });
  