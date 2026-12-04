import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type QuickAction = {
  id: string;
  label: string;
  subtitle: string;
  icon: IconName;
  route: string;
};

const ACTIONS: QuickAction[] = [
  {
    id: "crops",
    label: "My Crops",
    subtitle: "Track your fields",
    icon: "sprout-outline",
    route: "/(farmer)/crops",
  },
  {
    id: "labour",
    label: "Hire Labour",
    subtitle: "Find workers",
    icon: "account-hard-hat-outline",
    route: "/(farmer)/my-labour-jobs",
  },
  {
    id: "machinery",
    label: "Rent Machinery",
    subtitle: "Tractors & tools",
    icon: "tractor",
    route: "/(farmer)/machinery",
  },
  {
    id: "sell",
    label: "Sell Crops",
    subtitle: "Best market price",
    icon: "storefront-outline",
    route: "/(farmer)/my-sell-crops",
  },
];

export default function FarmerQuickActions() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Quick Actions</Text>

      <View style={styles.grid}>
        {ACTIONS.map((action) => (
          <Pressable
            key={action.id}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => router.push(action.route as never)}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons
                name={action.icon}
                size={24}
                color={theme.accentPrimary}
              />
            </View>

            <View style={styles.textBlock}>
              <Text style={styles.label} numberOfLines={1}>
                {action.label}
              </Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {action.subtitle}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    section: {
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingMd,
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd + 1,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacingSm + 2,
    },
    card: {
      flexGrow: 1,
      flexBasis: "47%",
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm + 2,
      padding: theme.spacingSm + 2,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderLight,
      shadowColor: theme.textPrimary,
      shadowOpacity: 0.05,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 2,
    },
    pressed: {
      opacity: 0.7,
    },
    iconBox: {
      width: 42,
      height: 42,
      borderRadius: theme.radiusSm + 2,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
    },
    textBlock: {
      flex: 1,
      gap: 1,
    },
    label: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    subtitle: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
  });
  