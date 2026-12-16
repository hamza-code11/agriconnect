import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { useLabourApplications } from "@/hooks/useJobApplications";
import { useLabourJobs } from "@/hooks/useLabourJobs";
import { createJobsStyles } from "./jobs.styles";

export default function JobsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createJobsStyles(theme), [theme]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { jobs, isLoading, refetch } = useLabourJobs();
  const { applications, refetch: refetchApps } = useLabourApplications();

  const appliedJobIds = useMemo(() => {
    const map: Record<number, "apply" | "offer"> = {};
    applications.forEach((app: any) => {
      if (app.hire_request?.id) {
        map[app.hire_request.id] = app.type;
      }
    });
    return map;
  }, [applications]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([refetch(), refetchApps()]);
    setIsRefreshing(false);
  };

  const filteredJobs = useMemo(() => {
    if (!searchQuery.trim()) return jobs;
    const q = searchQuery.toLowerCase().trim();
    return jobs.filter(
      (job: any) =>
        job.title?.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q)
    );
  }, [jobs, searchQuery]);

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
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  const renderJobCard = ({ item }: any) => {
    const appliedType = appliedJobIds[item.id];
    const isApplied = !!appliedType;
    const isOffer = appliedType === "offer";

    return (
      <Pressable
        style={[
          styles.card,
          isApplied && {
            borderColor: theme.success + "80",
            backgroundColor: theme.bgCard,
          },
        ]}
        onPress={() => router.push(`/(labour)/job-details?id=${item.id}` as never)}
      >
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text style={styles.farmerName}>By {item.farmer?.name || "Unknown"}</Text>
          </View>
          <View style={styles.payBadge}>
            <Text style={styles.payText}>{formatPayment(item.budget_amount, item.payment_type)}</Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>{item.location || "N/A"}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>
              {item.start_date}
              {item.end_date ? ` - ${item.end_date}` : ""}
            </Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>
              {formatTime(item.work_start_time)} - {formatTime(item.work_end_time)}
            </Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.postedAt}>{item.created_at}</Text>

          {isApplied ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: theme.radiusFull,
                backgroundColor: theme.successLight,
              }}
            >
              <Ionicons name="checkmark-circle" size={14} color={theme.success} />
              <Text
                style={{
                  color: theme.success,
                  fontFamily: theme.bold,
                  fontSize: 11,
                }}
              >
                {isOffer ? "Offer Sent" : "Applied"}
              </Text>
            </View>
          ) : (
            <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
          )}
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>

        <Text style={styles.headerTitle}>Available Jobs</Text>

        <Pressable
          style={styles.availabilityBtn}
          onPress={() => router.push("/(labour)/set-availability" as never)}
        >
          <Text style={styles.availabilityBtnText}>Job Profile</Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredJobs}
        keyExtractor={(item: any) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <Text style={styles.headerSubtitle}>
              {filteredJobs.length} jobs found near you
            </Text>

            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color={theme.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search by job or location..."
                placeholderTextColor={theme.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>
        }
        renderItem={renderJobCard}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="briefcase-outline" size={48} color={theme.textMuted} />
            <Text style={styles.emptyText}>
              {searchQuery ? `No jobs matching "${searchQuery}"` : "No open jobs available."}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
