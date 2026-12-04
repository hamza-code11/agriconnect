// features/labour/home/labour-nearby-jobs.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

const NEARBY_JOBS = [
  {
    id: "1",
    title: "Cotton Picking",
    location: "2 km away",
    pay: "Rs. 1200 / day",
    type: "Full Day",
  },
  {
    id: "2",
    title: "Tractor Driving",
    location: "5 km away",
    pay: "Rs. 2000 / day",
    type: "Half Day",
  },
  {
    id: "3",
    title: "Land Preparation",
    location: "3 km away",
    pay: "Rs. 1000 / day",
    type: "Full Day",
  },
];

export default function LabourNearbyJobs() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderJob = ({ item }: { item: typeof NEARBY_JOBS[0] }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push("/(labour)/job-details" as never)}
    >
      <View style={styles.cardTop}>
        <Text style={styles.jobTitle}>{item.title}</Text>
        <Text style={styles.pay}>{item.pay}</Text>
      </View>
      <View style={styles.cardBottom}>
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={14} color={theme.textMuted} />
          <Text style={styles.infoText}>{item.location}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.type}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Jobs Near You</Text>
        <Pressable onPress={() => router.push("/(labour)/(tabs)/jobs" as never)}>
          <Text style={styles.seeAll}>View All</Text>
        </Pressable>
      </View>
      <FlatList
        data={NEARBY_JOBS}
        keyExtractor={(item) => item.id}
        renderItem={renderJob}
        scrollEnabled={false} // Kyunke ye main ScrollView ke andar hai
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingMd,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacingMd,
    },
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    seeAll: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    listContent: {
      gap: theme.spacingSm,
    },
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusMd,
      padding: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderLight,
      marginBottom: theme.spacingSm,
    },
    cardTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacingSm,
    },
    jobTitle: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontMd,
    },
    pay: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    cardBottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    infoText: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    tag: {
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
    },
    tagText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: 10,
    },
  });
  