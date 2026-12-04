import { buyerTabs } from "@/features/buyer/constants";
import BottomTabBar from "@/features/buyer/layout/bottom-tab-bar";
import { Tabs } from "expo-router";

export default function BuyerTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <BottomTabBar {...(props as any)} items={buyerTabs} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="market" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="all-farmers" />
    </Tabs>
  );
}

