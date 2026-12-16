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
import { useLabourApplications } from "@/hooks/useJobApplications";
import { createMyOffersStyles } from "./my-offers.styles";

type FilterType = "all" | "pending" | "accepted" | "rejected";

export default function MyOffersScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyOffersStyles(theme), [theme]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { applications, isLoading, refetch } = useLabourApplications();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  // Filter by status
  const filteredApplications = useMemo(() => {
    if (filter === "all") return applications;
    return applications.filter((app: any) => app.status === filter);
  }, [applications, filter]);

  // Counts
  const pendingCount = applications.filter((a: any) => a.status === "pending").length;
  const acceptedCount = applications.filter((a: any) => a.status === "accepted").length;
  const rejectedCount = applications.filter((a: any) => a.status === "rejected").length;

  // Format payment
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

  const renderApplicationCard = ({ item }: any) => {
    const isOffer = item.type === "offer";
    const status = item.status;

    // Status colors
    let statusBg = theme.warningLight;
    let statusColor = theme.warning;
    let statusLabel = "Pending";
    let statusIcon: keyof typeof Ionicons.glyphMap = "time-outline";

    if (status === "accepted") {
      statusBg = theme.successLight;
      statusColor = theme.success;
      statusLabel = "Accepted";
      statusIcon = "checkmark-circle-outline";
    } else if (status === "rejected") {
      statusBg = theme.dangerLight;
      statusColor = theme.danger;
      statusLabel = "Rejected";
      statusIcon = "close-circle-outline";
    }

    return (
      <Pressable
        style={styles.card}
        onPress={() =>
          router.push(`/(labour)/job-details?id=${item.hire_request.id}` as never)
        }
      >
        {/* Header Row */}
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.jobTitle}>{item.hire_request.title}</Text>
            <Text style={styles.farmerName}>
              {isOffer ? "Custom Offer" : "Direct Application"}
            </Text>
          </View>
          {/* Type Badge */}
          <View
            style={{
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: theme.radiusFull,
              backgroundColor: isOffer ? theme.warning + "20" : theme.accentUltraLight,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontFamily: theme.bold,
                textTransform: "uppercase",
                color: isOffer ? theme.warning : theme.accentPrimary,
              }}
            >
              {isOffer ? "Offer" : "Applied"}
            </Text>
          </View>
        </View>

        {/* Details Row */}
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>
              {item.hire_request.start_date}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>{item.created_at}</Text>
          </View>
        </View>

        {/* Price Row */}
        <View style={styles.cardFooter}>
          <View style={{ flex: 1 }}>
            {isOffer && item.offered_amount ? (
              <>
                <Text style={styles.offerLabel}>Your Offer</Text>
                <Text style={styles.offerAmount}>
                  Rs. {Number(item.offered_amount).toLocaleString()}
                </Text>
                <Text style={styles.originalPriceText}>
                  Original: {formatPayment(item.hire_request.budget_amount, item.hire_request.payment_type)}
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.offerLabel}>Applied at posted rate</Text>
                <Text style={styles.offerAmount}>
                  {formatPayment(item.hire_request.budget_amount, item.hire_request.payment_type)}
                </Text>
              </>
            )}
          </View>

          {/* Status Badge */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: theme.radiusFull,
              backgroundColor: statusBg,
            }}
          >
            <Ionicons name={statusIcon} size={14} color={statusColor} />
            <Text
              style={{
                color: statusColor,
                fontFamily: theme.bold,
                fontSize: 11,
                textTransform: "uppercase",
              }}
            >
              {statusLabel}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Applications</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Filter Tabs */}
      <View
        style={{
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: theme.spacingMd,
          paddingVertical: theme.spacingSm,
        }}
      >
        {[
          { key: "all", label: `All (${applications.length})` },
          { key: "pending", label: `Pending (${pendingCount})` },
          { key: "accepted", label: `Accepted (${acceptedCount})` },
          { key: "rejected", label: `Rejected (${rejectedCount})` },
        ].map((tab) => (
          <Pressable
            key={tab.key}
            style={{
              flex: 1,
              paddingVertical: 8,
              borderRadius: theme.radiusFull,
              alignItems: "center",
              borderWidth: 1,
              borderColor: filter === tab.key ? theme.accentPrimary : theme.borderColor,
              backgroundColor: filter === tab.key ? theme.accentPrimary : theme.bgCard,
            }}
            onPress={() => setFilter(tab.key as FilterType)}
          >
            <Text
              style={{
                color: filter === tab.key ? "#FFFFFF" : theme.textSecondary,
                fontFamily: filter === tab.key ? theme.bold : theme.medium,
                fontSize: 11,
              }}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredApplications}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderApplicationCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color={theme.textMuted} />
            <Text style={styles.emptyText}>
              {filter === "all"
                ? "You haven't applied to any job yet.\nGo to Jobs and apply!"
                : `No ${filter} applications yet.`}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
