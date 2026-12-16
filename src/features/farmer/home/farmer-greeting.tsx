// src/features/farmer/home/farmer-greeting.tsx
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  greeting: string;
  name: string;
  tagline: string;
};

export default function FarmerGreeting({ greeting, name, tagline }: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {greeting}, {name}!
      </Text>
      <Text style={styles.tagline}>{tagline}</Text>
      <View style={styles.underline} />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      gap: 2,
    },
    title: {
      color: "#202820",  
      fontFamily: theme.extraBold,
      fontSize: theme.font2Xl,
    },
    tagline: {
      color: "#202820", 
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
    },
    underline: {
      width: 64,
      height: 3,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentPrimary,
      marginTop: 2,
    },
  });