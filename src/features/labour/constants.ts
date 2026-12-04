import type { TabItem } from "./layout/bottom-tab-bar";

export const labourTabs: TabItem[] = [
  {
    name: "index",
    label: "Home",
    href: "/(labour)/(tabs)",
    icon: "home-outline",
    iconActive: "home",
  },
  {
    name: "jobs",
    label: "Jobs",
    href: "/(labour)/(tabs)/jobs",
    icon: "briefcase-outline",
    iconActive: "briefcase",
  },
  {
    name: "my-offers", // Name change kiya (route ke hisaab se)
    label: "My Offers", // Label change kiya
    href: "/(labour)/my-offers", // Redirect path change kiya (Tabs ke bahar hai)
    icon: "document-text-outline", // Icon change kiya
    iconActive: "document-text",
  },
  {
    name: "profile",
    label: "Profile",
    href: "/(labour)/(tabs)/profile",
    icon: "person-outline",
    iconActive: "person",
  },
];