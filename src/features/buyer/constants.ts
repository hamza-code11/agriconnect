import type { TabItem } from "./layout/bottom-tab-bar";

export const buyerTabs: TabItem[] = [
  {
    name: "index",
    label: "Home",
    href: "/(buyer)/(tabs)",
    icon: "home-outline",
    iconActive: "home",
  },
  {
    name: "crops",
    label: "Crops",
    href: "/(buyer)/(tabs)/crops",
    icon: "leaf-outline",
    iconActive: "leaf",
  },
  {
    name: "my-offers",
    label: "My Offers",
    href: "/(buyer)/(tabs)/my-offers",
    icon: "document-text-outline",
    iconActive: "document-text",
  },
  {
    name: "profile",
    label: "Profile",
    href: "/(buyer)/(tabs)/profile",
    icon: "person-outline",
    iconActive: "person",
  },
];