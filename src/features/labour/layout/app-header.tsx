import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  title?: string;
  notificationCount?: number;
  onNotificationPress?: () => void;
  scrollY?: Animated.Value;
};

export default function LabourAppHeader({
  title = "AgriConnect",
  notificationCount = 0,
  onNotificationPress,
  scrollY,
}: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const bgOpacity = scrollY
    ? scrollY.interpolate({
        inputRange: [0, 80],
        outputRange: [0, 1],
        extrapolate: "clamp",
      })
    : 0;

  return (
    <View
      style={[styles.wrapper, { paddingTop: insets.top + theme.spacingSm }]}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.background, { opacity: bgOpacity }]}
      />

      <View style={styles.container}>
        <View style={styles.brand}>
          <Ionicons name="leaf" size={26} color={theme.accentPrimary} />
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.bell, pressed && styles.pressed]}
          onPress={onNotificationPress}
          hitSlop={8}
        >
          <Ionicons
            name="notifications-outline"
            size={20}
            color={theme.textPrimary}
          />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {notificationCount > 9 ? "9+" : notificationCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    wrapper: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      paddingBottom: theme.spacingSm,
      paddingHorizontal: theme.spacingMd,
    },
    background: {
      ...StyleSheet.absoluteFill,
      backgroundColor: theme.bgPrimary,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacingSm,
    },
    brand: {
      flexShrink: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingXs + 2,
    },
    title: {
      color: theme.accentPrimaryDark,
      fontFamily: theme.extraBold,
      fontSize: theme.fontXl,
    },
    bell: {
      width: 38,
      height: 38,
      borderRadius: theme.radiusFull,
      backgroundColor: `${theme.bgCard}D9`,
      alignItems: "center",
      justifyContent: "center",
    },
    pressed: {
      opacity: 0.7,
    },
    badge: {
      position: "absolute",
      top: -2,
      right: -2,
      minWidth: 16,
      height: 16,
      paddingHorizontal: 3,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.danger,
      alignItems: "center",
      justifyContent: "center",
    },
    badgeText: {
      color: theme.bgCard,
      fontFamily: theme.bold,
      fontSize: 10,
    },
  });