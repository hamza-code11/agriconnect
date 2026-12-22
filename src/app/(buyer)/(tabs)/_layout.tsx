// src/features/buyer/layout/... (jo file bhi hai)
import { buyerTabs } from "@/features/buyer/constants";
import BottomTabBar from "@/features/buyer/layout/bottom-tab-bar";
import { router, Tabs } from "expo-router";

export default function BuyerTabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabBar
          {...(props as any)}
          items={buyerTabs}
          centerAction={{
            icon: "scan",
            onPress: () => router.push("/(buyer)/ai-scan" as never),
          }}
        />
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="crops" />
      <Tabs.Screen name="ai-scan" />
      <Tabs.Screen name="my-purchases" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
