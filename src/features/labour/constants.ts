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
    name: "my-offers",
    label: "Applications",
    href: "/(labour)/my-offers",
    icon: "document-text-outline",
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
