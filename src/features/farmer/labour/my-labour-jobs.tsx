import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { useHireRequests } from "@/hooks/useHireRequests";
import { createMyLabourJobsStyles } from "./my-labour-jobs.styles";

type StatusFilter = "all" | "open" | "closed";

export default function MyLabourJobsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyLabourJobsStyles(theme), [theme]);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const {
    hireRequests,
    isLoading,
    setCurrentPage,
    updateHireRequest,
    isUpdating,
    deleteHireRequest,
  } = useHireRequests();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setCurrentPage(1);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  // Filter by status (frontend, kyunke backend status filter bhi karta hai)
  const filteredRequests = useMemo(() => {
    if (statusFilter === "all") return hireRequests;
    return hireRequests.filter((r: any) => r.status === statusFilter);
  }, [hireRequests, statusFilter]);

  const openCount = hireRequests.filter((r: any) => r.status === "open").length;
  const closedCount = hireRequests.filter((r: any) => r.status === "closed").length;

  // Toggle Open/Closed
  const handleToggleStatus = async (req: any) => {
    const newStatus = req.status === "open" ? "closed" : "open";
    try {
      await updateHireRequest({ id: req.id, data: { status: newStatus } });
    } catch (e) { }
  };

  // Delete request
  const handleDelete = async (id: number) => {
    try {
      await deleteHireRequest(id);
    } catch (e) { }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Labour Jobs</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Filter Tabs */}
      <View style={{ flexDirection: "row", gap: 8, paddingHorizontal: theme.spacingMd, paddingVertical: theme.spacingSm }}>
        {[
          { key: "all", label: `All (${hireRequests.length})` },
          { key: "open", label: `Open (${openCount})` },
          { key: "closed", label: `Closed (${closedCount})` },
        ].map((tab) => (
          <Pressable
            key={tab.key}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: theme.radiusFull,
              alignItems: "center",
              borderWidth: 1,
              borderColor: statusFilter === tab.key ? theme.accentPrimary : theme.borderColor,
              backgroundColor: statusFilter === tab.key ? theme.accentPrimary : theme.bgCard,
            }}
            onPress={() => setStatusFilter(tab.key as StatusFilter)}
          >
            <Text
              style={{
                color: statusFilter === tab.key ? "#FFFFFF" : theme.textSecondary,
                fontFamily: statusFilter === tab.key ? theme.bold : theme.medium,
                fontSize: theme.fontSm,
              }}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredRequests}
        keyExtractor={(item: any) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        renderItem={({ item }: any) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
            onPress={() => router.push(`/(farmer)/labour-details?id=${item.id}` as never)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.workType}>{item.title}</Text>
              <View
                style={[
                  styles.statusBadge,
                  item.status === "open" ? styles.badgeOpen : styles.badgeClosed,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === "open" ? styles.textOpen : styles.textClosed,
                  ]}
                >
                  {item.status === "open" ? "Open" : "Closed"}
                </Text>
              </View>
            </View>

            <View style={styles.cardBody}>
              <View style={styles.infoRow}>
                <Ionicons name="construct-outline" size={16} color={theme.textSecondary} />
                <Text style={styles.infoText} numberOfLines={1}>
                  {item.skills?.slice(0, 3).join(", ") || "No skills"}
                  {item.skills && item.skills.length > 3 ? ` +${item.skills.length - 3}` : ""}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={16} color={theme.textSecondary} />
                <Text style={styles.infoText}>
                  {item.start_date}
                  {item.end_date ? ` - ${item.end_date}` : ""}
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="time-outline" size={16} color={theme.textSecondary} />
                <Text style={styles.infoText}>
                  {item.work_start_time} - {item.work_end_time}
                </Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.postedOn}>{item.created_at}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                {/* Applications count badge */}
                {item.applications_count > 0 ? (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: theme.radiusFull,
                      backgroundColor: theme.accentUltraLight,
                    }}
                  >
                    <Ionicons name="people-outline" size={12} color={theme.accentPrimary} />
                    <Text
                      style={{
                        color: theme.accentPrimary,
                        fontFamily: theme.bold,
                        fontSize: 11,
                      }}
                    >
                      {item.applications_count} {item.applications_count === 1 ? "applicant" : "applicants"}
                    </Text>
                  </View>
                ) : (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: theme.radiusFull,
                      backgroundColor: theme.bgSecondary,
                    }}
                  >
                    <Ionicons name="people-outline" size={12} color={theme.textMuted} />
                    <Text
                      style={{
                        color: theme.textMuted,
                        fontFamily: theme.medium,
                        fontSize: 11,
                      }}
                    >
                      No applicants
                    </Text>
                  </View>
                )}

                <View style={styles.priceTag}>
                  <Text style={styles.priceText}>PKR {Number(item.budget_amount).toLocaleString()}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
              </View>
            </View>

            {/* Actions: Toggle Status + Delete */}
            <View style={{ flexDirection: "row", gap: 8, marginTop: theme.spacingSm, borderTopWidth: 1, borderTopColor: theme.borderLight, paddingTop: theme.spacingSm }}>
              <Pressable
                style={{
                  flex: 1,
                  paddingVertical: 8,
                  borderRadius: theme.radiusMd,
                  borderWidth: 1,
                  borderColor: item.status === "open" ? theme.warning : theme.success,
                  backgroundColor: item.status === "open" ? theme.warning + "10" : theme.success + "10",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
                onPress={(e) => {
                  e.stopPropagation();
                  handleToggleStatus(item);
                }}
                disabled={isUpdating}
              >
                <Ionicons
                  name={item.status === "open" ? "close-circle-outline" : "checkmark-circle-outline"}
                  size={16}
                  color={item.status === "open" ? theme.warning : theme.success}
                />
                <Text style={{
                  color: item.status === "open" ? theme.warning : theme.success,
                  fontFamily: theme.semiBold,
                  fontSize: 12,
                }}>
                  {item.status === "open" ? "Close Request" : "Reopen"}
                </Text>
              </Pressable>

              <Pressable
                style={{
                  width: 44,
                  paddingVertical: 8,
                  borderRadius: theme.radiusMd,
                  borderWidth: 1,
                  borderColor: theme.danger + "40",
                  backgroundColor: theme.danger + "10",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onPress={(e) => {
                  e.stopPropagation();
                  handleDelete(item.id);
                }}
              >
                <Ionicons name="trash-outline" size={16} color={theme.danger} />
              </Pressable>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="briefcase-outline" size={30} color={theme.accentPrimary} />
            </View>
            <Text style={styles.emptyTitle}>
              {statusFilter === "all" ? "No jobs posted yet" : `No ${statusFilter} jobs`}
            </Text>
            <Text style={styles.emptyText}>
              Your labour requests will appear here.
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push("/(farmer)/hire-labour" as never)}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Post New Request</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
