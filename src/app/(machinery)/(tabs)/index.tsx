import type { Theme } from "@/constants/theme";
import MachineryBanner from "@/features/machinery/home/machinery-banner";
import MachineryHero from "@/features/machinery/home/machinery-hero";
import MachineryQuickActions from "@/features/machinery/home/machinery-quick-actions";
import MachineryStats from "@/features/machinery/home/machinery-stats";
import MachineryAppHeader from "@/features/machinery/layout/app-header";
import { useAppTheme } from "@/hooks/use-app-theme";
import { router } from "expo-router";
import { useMemo, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export default function MachineryHomeScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const scrollY = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.screen}>
      <Animated.ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
      >
        <MachineryHero />
        <MachineryBanner />
        <MachineryQuickActions />
        <MachineryStats availableCount={5} bookedCount={2} />
      </Animated.ScrollView>

      <MachineryAppHeader
        scrollY={scrollY}
        notificationCount={2}
        onNotificationPress={() => router.push("/(machinery)/notifications" as never)}
      />
    </View>
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.bgPrimary },
  scroll: { paddingBottom: 120, paddingTop: 80 },
});

