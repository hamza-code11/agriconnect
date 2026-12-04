// app/(labour)/(tabs)/_layout.tsx
import { labourTabs } from "@/features/labour/constants";
import BottomTabBar from "@/features/labour/layout/bottom-tab-bar";
import { Tabs } from "expo-router";

export default function LabourTabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => (
        <BottomTabBar
          {...(props as any)}
          items={labourTabs}
          // Agar center action chahiye (jaise Farmer mein ai-scan hai)
          // centerAction={{
          //   icon: "add",
          //   onPress: () => router.push("/(labour)/apply-job" as never),
          // }}
        />
      )}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="jobs" />
      <Tabs.Screen name="my-offers" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="edit-profile" />
    </Tabs>
  );
}
