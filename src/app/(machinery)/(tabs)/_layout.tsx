import { machineryTabs } from "@/features/machinery/constants";
import BottomTabBar from "@/features/machinery/layout/bottom-tab-bar";
import { Tabs } from "expo-router";

export default function MachineryTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <BottomTabBar {...(props as any)} items={machineryTabs} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="machinery" />
      <Tabs.Screen name="bookings" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
