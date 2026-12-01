import { router } from "expo-router";
import { useMemo, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

import AppHeader from "@/components/layout/app-header";
import type { Theme } from "@/constants/theme";
import FarmerActiveCrops from "@/features/farmer/components/farmer-active-crops";
import FarmerHero from "@/features/farmer/components/farmer-hero";
import FarmerMarketPrices from "@/features/farmer/components/farmer-market-prices";
import FarmerQuickActions from "@/features/farmer/components/farmer-quick-actions";
import FarmerTodayTasks from "@/features/farmer/components/farmer-today-tasks";
import { useAppTheme } from "@/hooks/use-app-theme";

export default function FarmerHomeScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.screen}>
      <Animated.ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
      >
        <FarmerHero />
        <FarmerQuickActions />
        <FarmerActiveCrops />
        <FarmerTodayTasks />
        <FarmerMarketPrices />
      </Animated.ScrollView>

      <AppHeader
        scrollY={scrollY}
        notificationCount={2}
        onNotificationPress={() =>
          router.push("/(farmer)/notifications" as never)
        }
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    scroll: {
      paddingBottom: theme.spacingXl,
    },
  });