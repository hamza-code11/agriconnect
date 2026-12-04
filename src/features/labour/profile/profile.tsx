import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import {
    Appearance,
    Image,
    Pressable,
    ScrollView,
    Switch,
    Text,
    useColorScheme,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createProfileStyles } from "./profile.styles";

type MenuItem = {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  route: string;
};

// Labour ke hisaab se menu items update kiye hain
const MENU_ITEMS: MenuItem[] = [
  { title: "Edit Profile", icon: "pencil-outline", route: "/(labour)/edit-profile" },
  { title: "Set Availability", icon: "time-outline", route: "/(labour)/set-availability" },
  { title: "My Offers", icon: "document-text-outline", route: "/(labour)/my-offers" },
];

export default function LabourProfileScreen() {
  const theme = useAppTheme();
  const colorScheme = useColorScheme();
  const styles = useMemo(() => createProfileStyles(theme), [theme]);

  const isDark = colorScheme === "dark";

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const handleToggleTheme = (value: boolean) => {
    Appearance.setColorScheme(value ? "dark" : "light");
  };

  const handleLogout = () => {
    // TODO: yahan auth state / token clear karein
    router.replace("/(auth)/login" as never);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.accentPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Profile</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=11" }}
              style={styles.avatar}
            />
          </View>
          {/* Labour ka naam aur role */}
          <Text style={styles.name}>Hamza Ali</Text>
          <Text style={styles.role}>Labour / Farm Worker</Text>
        </View>

        {/* Menu items */}
        <View style={styles.menuList}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.title}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push(item.route as never)}
            >
              <View style={styles.menuLeft}>
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={theme.accentPrimary}
                />
                <Text style={styles.menuText}>{item.title}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={theme.textPrimary}
              />
            </Pressable>
          ))}

          {/* Dark / Light toggle */}
          <View style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Ionicons
                name={isDark ? "moon-outline" : "sunny-outline"}
                size={20}
                color={theme.accentPrimary}
              />
              <Text style={styles.menuText}>Dark Mode</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={handleToggleTheme}
              trackColor={{
                false: theme.borderColor,
                true: theme.accentPrimary,
              }}
              thumbColor={theme.textOnImage}
            />
          </View>

          {/* Logout */}
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              styles.logoutItem,
              pressed && styles.pressed,
            ]}
            onPress={handleLogout}
          >
            <View style={styles.menuLeft}>
              <Ionicons name="log-out-outline" size={20} color={theme.danger} />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
