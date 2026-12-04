import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { router } from "expo-router";
import { Fragment, useMemo } from "react";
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

export type CenterAction = {
  icon: IconName;
  onPress: () => void;
};

type Props = Partial<BottomTabBarProps> & {
  items: TabItem[];
  centerAction?: CenterAction;
  centerIndex?: number;
};

export default function BottomTabBar({
  state,
  items,
  centerAction,
  centerIndex,
}: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme, insets), [theme, insets]);

  const splitAt = centerIndex ?? Math.floor(items.length / 2);
  const activeName = state?.routes?.[state.index]?.name;

  const renderTab = (item: TabItem) => {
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
          size={22}
          color={focused ? theme.accentPrimary : theme.textMuted}
        />
        <Text style={[styles.label, focused && styles.labelActive]}>
          {item.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {items.map((item, index) => (
          <Fragment key={item.name}>
            {centerAction && index === splitAt && (
              <View style={styles.centerWrap}>
                <Pressable
                  style={({ pressed }) => [
                    styles.centerButton,
                    pressed && styles.centerPressed,
                  ]}
                  onPress={centerAction.onPress}
                >
                  <Ionicons name={centerAction.icon} size={28} color="#FFFFFF" />
                </Pressable>
              </View>
            )}
            {renderTab(item)}
          </Fragment>
        ))}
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
      borderRadius: theme.radiusFull,
      paddingVertical: theme.spacingSm,
      paddingHorizontal: theme.spacingSm,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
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
      color: theme.accentPrimaryDark,
      fontFamily: theme.bold,
    },
    centerWrap: {
      flex: 1,
      alignItems: "center",
      justifyContent: "flex-end",
    },
    centerButton: {
      width: 54,
      height: 54,
      marginBottom: theme.spacingXs,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 4,
      borderColor: theme.bgCard,
      shadowColor: theme.accentPrimaryDark,
      shadowOpacity: 0.35,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 6,
      transform: [{ translateY: -14 }],
    },
    centerPressed: {
      opacity: 0.85,
    },
  });

  