// src/features/buyer/components/buyer-hero.tsx
import AppImage from "@/components/ui/app-image";
import type { Theme } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function BuyerHero() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { user } = useAuth();

  // Fallback Initials (Agar user ki image na ho)
  const getInitials = () => {
    if (!user) return "U";
    return `${user.first_name?.charAt(0) || ""}${user.last_name?.charAt(0) || ""}`.toUpperCase();
  };

  // Role Formatting (machinery_provider -> Machinery Provider)
  const formatRole = (role?: string) => {
    if (!role) return "User";
    if (role === "machinery_provider") return "Machinery Provider";
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileImageWrapper}>
        <AppImage
          src={user?.image}
          alt={user?.first_name || "User"}
          style={styles.profileImage}
          fallbackText={getInitials()}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.greeting}>Hello,</Text>
        <Text style={styles.name} numberOfLines={1}>
          {user ? `${user.first_name} ${user.last_name}` : "Loading..."}
        </Text>
        {/* <Text style={styles.role}>{formatRole(user?.role)}</Text> */}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
      gap: theme.spacingMd,
    },
    profileImageWrapper: {
      width: 68,
      height: 68,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: theme.accentPrimary,
      overflow: "hidden",
    },
    profileImage: {
      width: "100%",
      height: "100%",
      // resizeMode prop AppImage ke andar handle ho raha hai
    },
    textContainer: {
      flex: 1,
      justifyContent: "center",
    },
    greeting: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm, // Thora chota kiya taake role ke liye jagah bache
      marginBottom: 2,
    },
    name: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      lineHeight: 24,
    },
    role: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      marginTop: 2,
      textTransform: "capitalize",
    },
  });
  