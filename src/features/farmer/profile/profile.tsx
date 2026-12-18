// src/features/farmer/profile/profile.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import {
    Alert,
    Appearance,
    Pressable,
    ScrollView,
    Switch,
    Text,
    useColorScheme,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAuth } from "@/context/AuthContext";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createProfileStyles } from "./profile.styles";

type MenuItem = {
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    route: string;
};

const MENU_ITEMS: MenuItem[] = [
    { title: "Edit Profile", icon: "pencil-outline", route: "/edit-profile" },
    { title: "My Crops", icon: "leaf-outline", route: "/crops" },
    { title: "Sell Crop", icon: "pricetag-outline", route: "/sell-crop" },
    { title: "Hire Labour", icon: "people-outline", route: "/hire-labour" },
    { title: "Report an Issue", icon: "alert-circle-outline", route: "/(farmer)/report" },
];

export default function ProfileScreen() {
    const theme = useAppTheme();
    const colorScheme = useColorScheme();
    const styles = useMemo(() => createProfileStyles(theme), [theme]);
    const { user, logout } = useAuth();

    const isDark = colorScheme === "dark";

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    const handleToggleTheme = (value: boolean) => {
        Appearance.setColorScheme(value ? "dark" : "light");
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Logout", 
                    style: "destructive", 
                    onPress: async () => {
                        await logout();
                    } 
                }
            ]
        );
    };

    const getInitials = () => {
        if (!user) return "U";
        return `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase();
    };

    // Role formatting
    const formatRole = (role?: string) => {
        if (!role) return "User";
        if (role === "machinery_provider") return "Machinery Provider";
        return role.charAt(0).toUpperCase() + role.slice(1);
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
                {/* Profile info - Dynamic */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <AppImage
                            src={user?.image}
                            alt={user?.first_name || "User"}
                            style={styles.avatar as any}
                            fallbackText={getInitials()}
                        />
                    </View>
                    <Text style={styles.name}>
                        {user ? `${user.first_name} ${user.last_name}` : "Loading..."}
                    </Text>
                    <Text style={styles.role}>{formatRole(user?.role)}</Text>
                    <Text style={{ color: theme.textSecondary, fontSize: 13, marginTop: 4 }}>
                        {user?.email}
                    </Text>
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