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

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useFarmerBookings } from "@/hooks/useFarmerBookings";
import { createMyBookingsStyles } from "./my-bookings.styles";

type FilterType = "all" | "booked" | "completed";

export default function MyBookingsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyBookingsStyles(theme), [theme]);

  const [filter, setFilter] = useState<FilterType>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { bookings, isLoading, setCurrentPage } = useFarmerBookings();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setCurrentPage(1);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  // Filter bookings
  const filteredBookings = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  // Calculate stats
  const activeCount = bookings.filter((b) => b.status === "booked").length;
  const completedCount = bookings.filter((b) => b.status === "completed").length;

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
        <Text style={styles.headerTitle}>My Bookings</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        {[
          { key: "all", label: `All (${bookings.length})` },
          { key: "booked", label: `Active (${activeCount})` },
          { key: "completed", label: `Completed (${completedCount})` },
        ].map((tab) => (
          <Pressable
            key={tab.key}
            style={[styles.tabBtn, filter === tab.key && styles.tabBtnActive]}
            onPress={() => setFilter(tab.key as FilterType)}
          >
            <Text style={[styles.tabText, filter === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Booking List */}
      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id.toString()}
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
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color={theme.textMuted} />
            <Text style={styles.emptyText}>
              {filter === "all"
                ? "No bookings yet"
                : `No ${filter} bookings`}
            </Text>
            <Text style={styles.emptySubText}>
              Rent a machinery to see bookings here
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const isActive = item.status === "booked";
          const isCompleted = item.status === "completed";

          return (
            <View style={styles.card}>
              {/* Status Badge */}
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: isActive
                      ? theme.warning + "20"
                      : isCompleted
                      ? theme.success + "20"
                      : theme.danger + "20",
                  },
                ]}
              >
                <Ionicons
                  name={isActive ? "time-outline" : isCompleted ? "checkmark-circle-outline" : "close-circle-outline"}
                  size={14}
                  color={isActive ? theme.warning : isCompleted ? theme.success : theme.danger}
                />
                <Text
                  style={[
                    styles.statusText,
                    {
                      color: isActive
                        ? theme.warning
                        : isCompleted
                        ? theme.success
                        : theme.danger,
                    },
                  ]}
                >
                  {isActive ? "Active" : isCompleted ? "Completed" : "Cancelled"}
                </Text>
              </View>

              {/* Machine Info */}
              <Pressable
                style={styles.machineRow}
                onPress={() =>
                  router.push(`/(farmer)/machinery-details?id=${item.machinery.id}` as never)
                }
              >
                <AppImage
                  src={item.machinery.image}
                  style={styles.machineImage}
                  fallbackText={item.machinery.name.charAt(0)}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.machineName}>{item.machinery.name}</Text>
                  <View style={styles.locationRow}>
                    <Ionicons name="location-outline" size={12} color={theme.textSecondary} />
                    <Text style={styles.locationText}>{item.machinery.location}</Text>
                  </View>
                  <Text style={styles.priceText}>
                    PKR {Number(item.price_per_day).toLocaleString()} / day
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </Pressable>

              {/* Booking Details */}
              <View style={styles.detailsBox}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Start Date</Text>
                  <Text style={styles.detailValue}>{item.start_date}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>End Date</Text>
                  <Text style={styles.detailValue}>{item.end_date}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Total Days</Text>
                  <Text style={styles.detailValue}>{item.total_days} days</Text>
                </View>
                <View style={[styles.detailRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total Amount</Text>
                  <Text style={styles.totalValue}>
                    PKR {Number(item.total_amount).toLocaleString()}
                  </Text>
                </View>
              </View>

              {/* Provider Info */}
              <View style={styles.providerRow}>
                <AppImage
                  src={item.provider.avatar}
                  style={styles.providerAvatar}
                  fallbackText={item.provider.name.charAt(0)}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.providerLabel}>Provided by</Text>
                  <Text style={styles.providerName}>{item.provider.name}</Text>
                </View>
                <View style={styles.bookingCodeBox}>
                  <Text style={styles.bookingCodeLabel}>Code</Text>
                  <Text style={styles.bookingCodeText}>{item.booking_code}</Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

