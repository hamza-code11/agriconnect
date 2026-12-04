import type { TabItem } from "./layout/bottom-tab-bar";

export const machineryTabs: TabItem[] = [
  {
    name: "index",
    label: "Home",
    href: "/(machinery)/(tabs)",
    icon: "home-outline",
    iconActive: "home",
  },
  {
    name: "machinery",
    label: "Machinery",
    href: "/(machinery)/(tabs)/machinery",
    icon: "construct-outline",
    iconActive: "construct",
  },
  {
    // 👇 Bookings ki jagah Add lagaya hai
    name: "add",
    label: "Add",
    href: "/(machinery)/add-machinery", 
    icon: "add-circle-outline",
    iconActive: "add-circle",
  },
  {
    name: "profile",
    label: "Profile",
    href: "/(machinery)/(tabs)/profile",
    icon: "person-outline",
    iconActive: "person",
  },
];