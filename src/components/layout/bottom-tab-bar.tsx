import { Ionicons } from "@expo/vector-icons";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Fragment, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type IconName = keyof typeof Ionicons.glyphMap;

export type TabItem = {
  name: string;
  label: string;
  icon: IconName;
  iconActive: IconName;
};

export type CenterAction = {
  icon: IconName;
  onPress: () => void;
};

type Props = BottomTabBarProps & {
  items: TabItem[];
  centerAction?: CenterAction;
  centerIndex?: number;
};

export default function BottomTabBar({
  state,
  navigation,
  items,
  centerAction,
  centerIndex,
}: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const splitAt = centerIndex ?? Math.floor(items.length / 2);

  const renderTab = (item: TabItem) => {
    const routeIndex = state.routes.findIndex((r) => r.name === item.name);
    if (routeIndex === -1) return null;

    const route = state.routes[routeIndex];
    const focused = state.index === routeIndex;

    const onPress = () => {
      const event = navigation.emit({
        type: "tabPress",
        target: route.key,
        canPreventDefault: true,
      });
      if (!focused && !event.defaultPrevented) {
        navigation.navigate(route.name, route.params);
      }
    };

    return (
      <Pressable
        key={item.name}
        style={styles.tab}
        onPress={onPress}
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
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, theme.spacingSm) },
      ]}
    >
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
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "flex-end",
      backgroundColor: theme.bgCard,
      borderTopWidth: 1,
      borderTopColor: theme.borderColor,
      paddingTop: theme.spacingSm,
      paddingHorizontal: theme.spacingSm,
    },
    tab: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      paddingVertical: theme.spacingXs,
    },
    label: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    labelActive: {
      color: theme.accentPrimary,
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
