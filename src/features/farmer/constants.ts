import type { Ionicons } from "@expo/vector-icons";

import type { TabItem } from "@/features/farmer/layout/bottom-tab-bar";

type IconName = keyof typeof Ionicons.glyphMap;

export type QuickAction = {
  key: string;
  label: string;
  icon: IconName;
  href: string;
};

export const farmerTabs: TabItem[] = [
  {
    name: "index",
    label: "Home",
    href: "/(farmer)",
    icon: "home-outline",
    iconActive: "home",
  },
  {
    name: "crops",
    label: "My Crops",
    href: "/(farmer)/(tabs)/crops",
    icon: "leaf-outline",
    iconActive: "leaf",
  },
  {
    name: "sell-crop",
    label: "Sell Crops",
    href: "/(farmer)/(tabs)/my-sell-crops",
    icon: "pricetag-outline",
    iconActive: "pricetag",
  },
  {
    name: "profile",
    label: "Profile",
    href: "/(farmer)/profile",
    icon: "person-circle-outline",
    iconActive: "person-circle",
  },
];

export const farmerQuickActions: QuickAction[] = [
  { key: "crops", label: "My Crops", icon: "leaf-outline", href: "/(farmer)/crops" },
  { key: "labour", label: "Hire Labour", icon: "people-outline", href: "/(farmer)/labour" },
  { key: "machinery", label: "Rent Machinery", icon: "construct-outline", href: "/(farmer)/machinery" },
  { key: "sell", label: "Sell Crops", icon: "cash-outline", href: "/(farmer)/market" },
];
