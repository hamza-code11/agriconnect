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
    name: "market",
    label: "Market",
    href: "/(buyer)/(tabs)/market",
    icon: "storefront-outline",
    iconActive: "storefront",
  },
  {
    name: "orders",
    label: "Orders",
    href: "/(buyer)/(tabs)/orders",
    icon: "cart-outline",
    iconActive: "cart",
  },
  {
    name: "profile",
    label: "Profile",
    href: "/(buyer)/(tabs)/profile",
    icon: "person-outline",
    iconActive: "person",
  },
];
