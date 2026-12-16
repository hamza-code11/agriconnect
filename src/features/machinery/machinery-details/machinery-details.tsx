import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMachineryDetails } from "@/hooks/useMachineryDetails";
import { createMachineryDetailsStyles } from "./machinery-details.styles";

export default function MachineryDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMachineryDetailsStyles(theme), [theme]);

  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  const { details: machine, isLoading } = useMachineryDetails(numericId);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)/machinery" as never);
  };

  // Date & Time Formatting
  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Calculate Remaining Days
  const getRemainingDays = (bookedUntil: string | null) => {
    if (!bookedUntil) return 0;
    const now = new Date();
    const until = new Date(bookedUntil);
    const diff = until.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!machine) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Machinery not found!</Text>
          <Pressable onPress={handleBack} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isBooked = machine.status === "booked";
  const remainingDays = isBooked ? getRemainingDays(machine.booked_until) : 0;
  const bookings = machine.bookings || [];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Machinery Details</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Hero Image */}
        <AppImage
          src={machine.image}
          style={styles.heroImage}
          fallbackText={machine.name.charAt(0)}
        />

        {/* Main Info Card */}
        <View style={styles.card}>
          <Text style={styles.machineName}>{machine.name}</Text>
          
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color={theme.textSecondary} />
            <Text style={styles.locationText}>{machine.location}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceValue}>PKR {Number(machine.price_per_day).toLocaleString()}</Text>
            <Text style={styles.priceUnit}>/ day</Text>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Current Status</Text>
          
          <View style={styles.statusHeader}>
            <View style={[
              styles.statusBadge,
              { backgroundColor: isBooked ? theme.warning + "20" : theme.success + "20" }
            ]}>
              <Ionicons 
                name={isBooked ? "time-outline" : "checkmark-circle-outline"} 
                size={16} 
                color={isBooked ? theme.warning : theme.success} 
              />
              <Text style={[
                styles.statusBadgeText, 
                { color: isBooked ? theme.warning : theme.success }
              ]}>
                {isBooked ? "Booked" : "Available"}
              </Text>
            </View>
          </View>

          {isBooked && (
            <View style={styles.bookingInfoList}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Total Days Booked:</Text>
                <Text style={styles.infoValue}>{machine.booked_days} days</Text>
              </View>
              
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Booked Until:</Text>
                <Text style={styles.infoValue}>{formatDateTime(machine.booked_until)}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Remaining:</Text>
                <Text style={[styles.infoValue, { color: theme.warning }]}>
                  {remainingDays} days left
                </Text>
              </View>

              <View style={styles.availableDateBox}>
                <Ionicons name="calendar-outline" size={18} color={theme.accentPrimary} />
                <Text style={styles.availableDateText}>
                  Will be available again on{" "}
                  <Text style={{ fontFamily: theme.bold }}>
                    {formatDateTime(machine.booked_until)}
                  </Text>
                </Text>
              </View>
            </View>
          )}

          {!isBooked && (
            <View style={styles.availableBox}>
              <Ionicons name="checkmark-circle" size={20} color={theme.success} />
              <Text style={styles.availableText}>
                This machinery is currently available for booking.
              </Text>
            </View>
          )}
        </View>

        {/* 🔥 Booking History Section */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Booking History ({bookings.length})
          </Text>

          {bookings.length === 0 ? (
            <View style={{ alignItems: "center", paddingVertical: 20, gap: 8 }}>
              <Ionicons name="calendar-outline" size={40} color={theme.textMuted} />
              <Text style={{ color: theme.textSecondary, fontFamily: theme.regular }}>
                No bookings yet
              </Text>
            </View>
          ) : (
            <View style={{ gap: 12 }}>
              {bookings.map((b: any) => (
                <View
                  key={b.id}
                  style={{
                    backgroundColor: theme.bgSecondary,
                    borderRadius: theme.radiusMd,
                    padding: 12,
                    gap: 8,
                    borderWidth: 1,
                    borderColor: theme.borderLight,
                  }}
                >
                  {/* Farmer Info */}
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                    <AppImage
                      src={b.farmer?.avatar}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                      }}
                      fallbackText={b.farmer?.name?.charAt(0) || "?"}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={{
                        color: theme.textPrimary,
                        fontFamily: theme.semiBold,
                        fontSize: theme.fontSm,
                      }}>
                        {b.farmer?.name}
                      </Text>
                      <Text style={{
                        color: theme.textSecondary,
                        fontFamily: theme.regular,
                        fontSize: theme.fontXs,
                      }}>
                        📞 {b.farmer?.phone}
                      </Text>
                    </View>
                    <View style={{
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: theme.radiusFull,
                      backgroundColor: b.status === "booked"
                        ? theme.warning + "20"
                        : b.status === "completed"
                        ? theme.success + "20"
                        : theme.danger + "20",
                    }}>
                      <Text style={{
                        color: b.status === "booked"
                          ? theme.warning
                          : b.status === "completed"
                          ? theme.success
                          : theme.danger,
                        fontFamily: theme.bold,
                        fontSize: 10,
                        textTransform: "uppercase",
                      }}>
                        {b.status}
                      </Text>
                    </View>
                  </View>

                  {/* Dates & Days */}
                  <View style={{
                    borderTopWidth: 1,
                    borderTopColor: theme.borderColor,
                    paddingTop: 8,
                    gap: 4,
                  }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>Start Date</Text>
                      <Text style={{ color: theme.textPrimary, fontFamily: theme.medium, fontSize: 12 }}>
                        {b.start_date}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>End Date</Text>
                      <Text style={{ color: theme.textPrimary, fontFamily: theme.medium, fontSize: 12 }}>
                        {b.end_date}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>Total Days</Text>
                      <Text style={{ color: theme.textPrimary, fontFamily: theme.semiBold, fontSize: 12 }}>
                        {b.total_days} days
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>Total Amount</Text>
                      <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold, fontSize: 13 }}>
                        PKR {Number(b.total_amount).toLocaleString()}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>Booking Code</Text>
                      <Text style={{ color: theme.textPrimary, fontFamily: theme.medium, fontSize: 12 }}>
                        {b.booking_code}
                      </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>Booked On</Text>
                      <Text style={{ color: theme.textSecondary, fontSize: 11 }}>
                        {b.created_at}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Additional Info */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Additional Info</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Added On:</Text>
            <Text style={styles.infoValue}>
              {new Date(machine.created_at).toLocaleDateString("en-GB", {
                day: "2-digit", month: "short", year: "numeric"
              })}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Machinery ID:</Text>
            <Text style={styles.infoValue}>#{machine.id}</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
