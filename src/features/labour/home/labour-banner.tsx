import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo } from "react";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useLabourJobs } from "@/hooks/useLabourJobs";

export default function LabourBanner() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { jobs } = useLabourJobs();
  const openJobsCount = jobs?.length ?? 0;

  const handleViewJobs = () => {
    router.push("/(labour)/(tabs)/jobs" as never);
  };

  return (
    <View style={styles.container}>
      {/* 🔥 Banner sirf View, Pressable nahi */}
      <View style={styles.banner}>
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
              <Text style={styles.title}>Available Jobs</Text>
              <Text style={styles.count}>{openJobsCount}</Text>

              {/* 🔥 Sirf ye Pressable hai */}
              <Pressable
                style={({ pressed }) => [
                  styles.actionRow,
                  pressed && { opacity: 0.7 },
                ]}
                onPress={handleViewJobs}
                hitSlop={10}
              >
                <Text style={styles.actionText}>View Jobs</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </Pressable>
            </View>
          </LinearGradient>
        </ImageBackground>
      </View>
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
      height: 140,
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
    },
    title: {
      color: "#FFFFFF",
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
      textTransform: "uppercase",
      letterSpacing: 1,
    },
    count: {
      color: "#FFFFFF",
      fontFamily: theme.extraBold,
      fontSize: 32,
      lineHeight: 36,
      marginVertical: 2,
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      alignSelf: "flex-start",
    },
    actionText: {
      color: "#FFFFFF",
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
  });
  