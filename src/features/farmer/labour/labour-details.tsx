import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useHireRequest, useHireRequests } from "@/hooks/useHireRequests";
import { useJobApplications } from "@/hooks/useJobApplications";
import { createLabourDetailsStyles } from "./labour-details.styles";
import LabourProfileModal from "./labour-profile-modal";

export default function LabourDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createLabourDetailsStyles(theme), [theme]);

  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  const { job, isLoading } = useHireRequest(numericId);
  const {
    updateHireRequest,
    isUpdating,
    deleteHireRequest,
  } = useHireRequests();

  const {
    applications,
    isLoading: isLoadingApps,
    updateStatus,
    isUpdating: isUpdatingApp,
  } = useJobApplications(numericId);

  const [localAcceptOffers, setLocalAcceptOffers] = useState(false);
  const [profileModalData, setProfileModalData] = useState<any>(null);

  useEffect(() => {
    if (job) {
      setLocalAcceptOffers(job.accept_offers ?? false);
    }
  }, [job?.accept_offers]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/my-labour-jobs" as never);
  };

  const formatTime = (timeStr: string | null | undefined) => {
    if (!timeStr) return "N/A";
    const [h, m] = timeStr.split(":");
    const d = new Date();
    d.setHours(Number(h), Number(m));
    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatPayment = (amount: string, type: string) => {
    const amt = Number(amount).toLocaleString();
    if (type === "per_day") return `PKR ${amt} / day`;
    if (type === "per_hour") return `PKR ${amt} / hour`;
    return `PKR ${amt} (Fixed)`;
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, styles.loadingCenter]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!job) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Job not found!</Text>
          <Pressable onPress={handleBack} style={styles.notFoundBtn}>
            <Text style={styles.notFoundBtnText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOpen = job.status === "open";

  const handleEditClick = () => {
    router.push(`/(farmer)/edit-labour-job?id=${job.id}` as never);
  };

  const handleStatusClick = () => {
    Alert.alert(
      "Change Status",
      `Do you want to ${isOpen ? "Close" : "Re-open"} this job request?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: isOpen ? "Close Job" : "Open Job",
          onPress: async () => {
            try {
              await updateHireRequest({
                id: job.id,
                data: { status: isOpen ? "closed" : "open" },
              });
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Job",
      "Are you sure you want to delete this request?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteHireRequest(job.id);
              router.back();
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleToggleAcceptOffers = async (value: boolean) => {
    const previousValue = localAcceptOffers;
    setLocalAcceptOffers(value);
    try {
      await updateHireRequest({
        id: job.id,
        data: { accept_offers: value },
      });
    } catch (e) {
      setLocalAcceptOffers(previousValue);
      Alert.alert("Error", "Failed to update. Please try again.");
    }
  };

  const handleAccept = (appId: number, labourName: string) => {
    Alert.alert(
      "Accept Application?",
      `Accept ${labourName} for this job? Other pending applications will be automatically rejected.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Accept",
          onPress: async () => {
            try {
              await updateStatus({ id: appId, status: "accepted" });
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleReject = (appId: number, labourName: string) => {
    Alert.alert(
      "Reject Application?",
      `Reject ${labourName}'s application?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reject",
          style: "destructive",
          onPress: async () => {
            try {
              await updateStatus({ id: appId, status: "rejected" });
            } catch (e) {}
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Labour Request</Text>
        <View style={styles.headerActions}>
          <Pressable onPress={handleEditClick} hitSlop={8}>
            <Ionicons name="pencil" size={20} color={theme.textPrimary} />
          </Pressable>
          <Pressable onPress={handleDelete} hitSlop={8}>
            <Ionicons name="trash-outline" size={20} color={theme.danger} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeaderRow}>
            <Text style={styles.summaryTitle}>{job.title}</Text>
            <Pressable
              onPress={handleStatusClick}
              style={[
                styles.statusBadge,
                isOpen ? styles.badgeOpen : styles.badgeClosed,
              ]}
              disabled={isUpdating}
            >
              <Text
                style={[
                  styles.statusText,
                  isOpen ? styles.textOpen : styles.textClosed,
                ]}
              >
                {isOpen ? "Open" : "Closed"}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.summaryDescription}>{job.description}</Text>

          <View style={styles.summaryRow}>
            <Ionicons name="construct-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Skills:{" "}
              <Text style={styles.summaryTextBold}>
                {job.skills?.join(", ") || "N/A"}
              </Text>
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="calendar-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Period: {job.start_date}
              {job.end_date ? ` - ${job.end_date}` : ""}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="time-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Working Hours: {formatTime(job.work_start_time)} - {formatTime(job.work_end_time)}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="cash-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Budget:{" "}
              <Text style={styles.summaryTextBold}>
                {formatPayment(job.budget_amount, job.payment_type)}
              </Text>
            </Text>
          </View>

          {job.location && (
            <View style={styles.summaryRow}>
              <Ionicons name="location-outline" size={18} color={theme.accentPrimary} />
              <Text style={styles.summaryText}>Location: {job.location}</Text>
            </View>
          )}

          <View style={styles.summaryRow}>
            <Ionicons name="calendar-number-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>Posted on: {job.created_at}</Text>
          </View>

          {/* Accept Offers Toggle */}
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleTitle}>Accept Offers</Text>
              <Text style={styles.toggleSubtitle}>
                Allow labourers to send custom price offers
              </Text>
            </View>
            <Switch
              value={localAcceptOffers}
              onValueChange={handleToggleAcceptOffers}
              trackColor={{ false: theme.borderColor, true: theme.accentPrimary }}
              thumbColor="#FFFFFF"
              disabled={isUpdating}
            />
          </View>
        </View>

        {/* Applications Header */}
        <View style={styles.offersHeader}>
          <Text style={styles.sectionTitle}>
            Received Applications ({applications.length})
          </Text>
        </View>

        {isLoadingApps ? (
          <View style={styles.loadingApps}>
            <ActivityIndicator color={theme.accentPrimary} />
          </View>
        ) : applications.length === 0 ? (
          <View style={styles.emptyOffers}>
            <Ionicons name="people-outline" size={40} color={theme.textMuted} />
            <Text style={styles.emptyTitle}>No applications yet.</Text>
            <Text style={styles.emptySubtitle}>
              Labourers will appear here when they apply.
            </Text>
          </View>
        ) : (
          applications.map((app: any) => {
            const profile = app.labour?.profile;

            return (
              <View key={app.id} style={styles.applicationCard}>
                {/* 🔥 Header: Labour Info + Type Badge (Clickable → opens modal) */}
                <Pressable
                  style={styles.applicationHeader}
                  onPress={() => setProfileModalData({ profile, labour: app.labour })}
                >
                  <AppImage
                    src={app.labour?.avatar}
                    style={styles.applicationAvatar}
                    fallbackText={app.labour?.name?.charAt(0) || "?"}
                  />
                  <View style={styles.applicationInfo}>
                    <Text style={styles.applicationName}>{app.labour?.name}</Text>
                    <Text style={styles.applicationPhone}>{app.labour?.phone}</Text>
                  </View>
                  <View
                    style={[
                      styles.typeBadge,
                      app.type === "offer" ? styles.typeBadgeOffer : styles.typeBadgeApply,
                    ]}
                  >
                    <Text
                      style={[
                        styles.typeBadgeText,
                        app.type === "offer" ? styles.typeTextOffer : styles.typeTextApply,
                      ]}
                    >
                      {app.type === "offer" ? "Offer" : "Applied"}
                    </Text>
                  </View>
                </Pressable>

                {/* Offer Amount */}
                {app.type === "offer" && app.offered_amount && (
                  <View style={styles.offerBox}>
                    <Text style={styles.offerBoxLabel}>Offered Rate</Text>
                    <Text style={styles.offerBoxValue}>
                      PKR {Number(app.offered_amount).toLocaleString()}
                    </Text>
                  </View>
                )}

                <Text style={styles.appliedTime}>{app.created_at}</Text>

                {/* Status / Actions */}
                {app.status === "pending" ? (
                  <View style={styles.actionRow}>
                    <Pressable
                      style={styles.rejectBtn}
                      onPress={() => handleReject(app.id, app.labour?.name || "this labour")}
                      disabled={isUpdatingApp}
                    >
                      <Text style={styles.rejectBtnText}>Reject</Text>
                    </Pressable>
                    <Pressable
                      style={styles.acceptBtn}
                      onPress={() => handleAccept(app.id, app.labour?.name || "this labour")}
                      disabled={isUpdatingApp}
                    >
                      <Text style={styles.acceptBtnText}>Accept</Text>
                    </Pressable>
                  </View>
                ) : (
                  <View
                    style={[
                      styles.finalStatus,
                      app.status === "accepted"
                        ? styles.finalStatusAccepted
                        : styles.finalStatusRejected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.finalStatusText,
                        app.status === "accepted"
                          ? styles.finalStatusTextAccepted
                          : styles.finalStatusTextRejected,
                      ]}
                    >
                      {app.status}
                    </Text>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>

      {/* Profile Modal */}
      <LabourProfileModal
        visible={!!profileModalData}
        onClose={() => setProfileModalData(null)}
        labour={profileModalData?.labour || null}
        profile={profileModalData?.profile || null}
      />
    </SafeAreaView>
  );
}
