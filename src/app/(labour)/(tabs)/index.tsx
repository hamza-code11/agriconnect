import { router } from "expo-router";
import { useMemo, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

import type { Theme } from "@/constants/theme";
import LabourActiveJobs from "@/features/labour/home/labour-active-jobs";
import LabourBanner from "@/features/labour/home/labour-banner";
import LabourHero from "@/features/labour/home/labour-hero";
// import LabourNearbyJobs from "@/features/labour/home/labour-nearby-jobs";
import LabourQuickActions from "@/features/labour/home/labour-quick-actions";
import LabourAppHeader from "@/features/labour/layout/app-header";
import { useAppTheme } from "@/hooks/use-app-theme";

export default function LabourHomeScreen() {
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
        <LabourHero />
        
        {/* Yahan Banner Add kiya hai */}
        <LabourBanner /> 
        
        <LabourQuickActions />
        <LabourActiveJobs />
        {/* <LabourNearbyJobs /> */}
      </Animated.ScrollView>

      <LabourAppHeader
        scrollY={scrollY}
        notificationCount={2}
        onNotificationPress={() =>
          router.push("/(labour)/notifications" as never)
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
      paddingBottom: 80,
      paddingTop: 80,
    },
  });