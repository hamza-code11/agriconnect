import type { Ionicons } from "@expo/vector-icons";

import type { TabItem } from "@/components/layout/bottom-tab-bar";

type IconName = keyof typeof Ionicons.glyphMap;

export type QuickAction = {
  key: string;
  label: string;
  icon: IconName;
  href: string;
};

export const farmerTabs: TabItem[] = [
  { name: "index", label: "Home", icon: "home-outline", iconActive: "home" },
  {
    name: "crops",
    label: "Crops",
    icon: "leaf-outline",
    iconActive: "leaf",
  },
  {
    name: "bookings",
    label: "Bookings",
    icon: "calendar-outline",
    iconActive: "calendar",
  },
  {
    name: "market",
    label: "Market",
    icon: "storefront-outline",
    iconActive: "storefront",
  },
];

export const farmerQuickActions: QuickAction[] = [
  { key: "crops", label: "My Crops", icon: "leaf-outline", href: "/(farmer)/crops" },
  { key: "labour", label: "Hire Labour", icon: "people-outline", href: "/(farmer)/labour" },
  { key: "machinery", label: "Rent Machinery", icon: "construct-outline", href: "/(farmer)/machinery" },
  { key: "sell", label: "Sell Crops", icon: "cash-outline", href: "/(farmer)/market" },
];
