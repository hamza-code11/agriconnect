import type { Theme } from "@/constants/theme";
import BuyerBanner from "@/features/buyer/home/buyer-banner";
import BuyerHero from "@/features/buyer/home/buyer-hero";
import BuyerQuickActions from "@/features/buyer/home/buyer-quick-actions";
import PopularCrops from "@/features/buyer/home/popular-crops";
import TopFarmers from "@/features/buyer/home/top-farmers";
import BuyerAppHeader from "@/features/buyer/layout/app-header";
import { useAppTheme } from "@/hooks/use-app-theme";
import { router } from "expo-router";
import { useMemo, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

export default function BuyerHomeScreen() {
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
        <BuyerHero />
        <BuyerBanner />
        <BuyerQuickActions />
        <PopularCrops />
        <TopFarmers  /> 
      </Animated.ScrollView>

      <BuyerAppHeader
        scrollY={scrollY}
        notificationCount={3}
        onNotificationPress={() => router.push("/(buyer)/notifications" as never)}
      />
    </View>
  );
}

const createStyles = (theme: Theme) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.bgPrimary },
  scroll: { paddingBottom: 120, paddingTop: 80 },
});

