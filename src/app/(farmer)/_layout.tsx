import { router, Tabs } from "expo-router";

import BottomTabBar from "@/components/layout/bottom-tab-bar";
import { farmerTabs } from "@/features/farmer/constants";

export default function FarmerLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabBar
          {...props}
          items={farmerTabs}
          centerAction={{
            icon: "add",
            onPress: () => router.push("/(farmer)/add-crop" as never),
          }}
        />
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="crops" />
      <Tabs.Screen name="bookings" />
      <Tabs.Screen name="market" />
    </Tabs>
  );
}
