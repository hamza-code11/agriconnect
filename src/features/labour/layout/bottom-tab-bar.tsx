// features/labour/layout/bottom-tab-bar.tsx
import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type IconName = keyof typeof Ionicons.glyphMap;

export type TabItem = {
  name: string;
  label: string;
  href: string;
  icon: IconName;
  iconActive: IconName;
};

type Props = Partial<BottomTabBarProps> & {
  items: TabItem[];
};

export default function BottomTabBar({ state, items }: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme, insets), [theme, insets]);

  const activeName = state?.routes?.[state.index]?.name;

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {items.map((item) => {
          const focused = activeName === item.name;

          return (
            <Pressable
              key={item.name}
              style={styles.tab}
              onPress={() => {
                if (!focused) router.navigate(item.href as never);
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
            >
              <Ionicons
                name={focused ? item.iconActive : item.icon}
                size={24}
                color={focused ? theme.accentPrimaryDark : theme.textMuted}
              />
              <Text style={[styles.label, focused && styles.labelActive]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme, insets: any) =>
  StyleSheet.create({
    wrapper: {
      position: "absolute",
      bottom: Math.max(insets.bottom, theme.spacingMd),
      left: theme.spacingMd,
      right: theme.spacingMd,
    },
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusFull, // Screenshot jaisa round shape
      paddingVertical: theme.spacingSm,
      paddingHorizontal: theme.spacingSm,
      // Shadow for iOS
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      // Shadow for Android
      elevation: 8,
      borderWidth: 1,
      borderColor: theme.borderLight,
    },
    tab: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    },
    label: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    labelActive: {
      color: theme.accentPrimaryDark, // Screenshot me dark green color hai
      fontFamily: theme.bold,
    },
  });
  