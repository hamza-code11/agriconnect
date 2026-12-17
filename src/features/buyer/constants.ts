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
    name: "my-purchases",              
    label: "My Purchases",             
    href: "/(buyer)/(tabs)/my-purchases",  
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