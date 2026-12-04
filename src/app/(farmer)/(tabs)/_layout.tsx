import { farmerTabs } from "@/features/farmer/constants";
import BottomTabBar from "@/features/farmer/layout/bottom-tab-bar";
import { router, Tabs } from "expo-router";

export default function FarmerTabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabBar
          {...(props as any)}
          items={farmerTabs}
          centerAction={{
            icon: "add",
            onPress: () => router.push("/(farmer)/ai-scan" as never),
          }}
        />
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="crops" />
      <Tabs.Screen name="ai-scan" />
      <Tabs.Screen name="my-sell-crops" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}