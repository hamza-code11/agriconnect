import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useLabourJobs } from "@/hooks/useLabourJobs";

export default function LabourActiveJobs() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { jobs, isLoading } = useLabourJobs();

  // 🔥 Latest 3 jobs (id descending)
  const latestJobs = useMemo(() => {
    if (!jobs) return [];
    return [...jobs]
      .sort((a: any, b: any) => b.id - a.id)
      .slice(0, 3);
  }, [jobs]);

  const formatTime = (timeStr: string) => {
    if (!timeStr) return "";
    const [h, m] = timeStr.split(":");
    const d = new Date();
    d.setHours(Number(h), Number(m));
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const formatPayment = (amount: string, type: string) => {
    const amt = Number(amount).toLocaleString();
    if (type === "per_day") return `Rs. ${amt} / day`;
    if (type === "per_hour") return `Rs. ${amt} / hour`;
    return `Rs. ${amt} (Fixed)`;
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.sectionTitle}>Active Jobs</Text>
        </View>
        <View style={{ paddingVertical: 30, alignItems: "center" }}>
          <ActivityIndicator color={theme.accentPrimary} />
        </View>
      </View>
    );
  }

  if (latestJobs.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.sectionTitle}>Active Jobs</Text>
        </View>
        <View style={{ paddingVertical: 30, alignItems: "center" }}>
          <Ionicons name="briefcase-outline" size={40} color={theme.textMuted} />
          <Text style={{ color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontSm, marginTop: 8 }}>
            No open jobs available.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Active Jobs</Text>
        <Pressable onPress={() => router.push("/(labour)/(tabs)/jobs" as never)}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      {latestJobs.map((job: any) => (
        <Pressable
          key={job.id}
          style={styles.card}
          onPress={() => router.push(`/(labour)/job-details?id=${job.id}` as never)}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="briefcase" size={24} color={theme.accentPrimary} />
            </View>
            <View style={styles.cardTitleContainer}>
              <Text style={styles.jobTitle} numberOfLines={1}>{job.title}</Text>
              <Text style={styles.farmerName} numberOfLines={1}>By {job.farmer?.name || "Unknown"}</Text>
            </View>
            <View style={styles.payBadge}>
              <Text style={styles.payText}>{formatPayment(job.budget_amount, job.payment_type)}</Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={16} color={theme.textMuted} />
              <Text style={styles.detailText} numberOfLines={1}>{job.location || "N/A"}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="time-outline" size={16} color={theme.textMuted} />
              <Text style={styles.detailText}>
                {formatTime(job.work_start_time)} - {formatTime(job.work_end_time)}
              </Text>
            </View>
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={14} color={theme.textMuted} />
              <Text style={styles.detailText}>
                {job.start_date}{job.end_date ? ` - ${job.end_date}` : ""}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </View>
        </Pressable>
      ))}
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
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      padding: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 3,
      marginBottom: theme.spacingMd,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: theme.spacingMd,
    },
    iconBox: {
      width: 44,
      height: 44,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      marginRight: theme.spacingSm,
    },
    cardTitleContainer: {
      flex: 1,
      paddingRight: theme.spacingSm,
    },
    jobTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    farmerName: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    payBadge: {
      backgroundColor: theme.successLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusSm,
    },
    payText: {
      color: theme.success,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    detailsRow: {
      flexDirection: "row",
      gap: theme.spacingMd,
      marginBottom: theme.spacingMd,
      paddingBottom: theme.spacingMd,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    detailItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      flexShrink: 1,
    },
    detailText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
      flexShrink: 1,
    },
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
  });
  