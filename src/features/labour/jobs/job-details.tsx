import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useCreateApplication } from "@/hooks/useJobApplications";
import { useLabourJobs } from "@/hooks/useLabourJobs";
import { createJobDetailsStyles } from "./job-details.styles";

export default function JobDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createJobDetailsStyles(theme), [theme]);

  const { id } = useLocalSearchParams<{ id: string }>();
  const numericId = Number(id);

  const { jobs, isLoading } = useLabourJobs();
  const job = useMemo(
    () => jobs.find((j: any) => j.id === numericId),
    [jobs, numericId]
  );

  const createApplication = useCreateApplication();
  const isApplying = createApplication.isPending;

  const [isOfferModalVisible, setIsOfferModalVisible] = useState(false);
  const [offerAmount, setOfferAmount] = useState("");
  const [isSendingOffer, setIsSendingOffer] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const handleCall = () => {
    if (!job?.farmer?.phone) return;
    Linking.openURL(`tel:${job.farmer.phone.replace(/\s+/g, "")}`);
  };

  const handleMsg = () => {
    if (!job?.farmer?.phone) return;
    Linking.openURL(`sms:${job.farmer.phone.replace(/\s+/g, "")}`);
  };

  const handleApply = () => {
    if (!job) return;
    Alert.alert(
      "Apply for Job?",
      `Do you want to apply for "${job.title}" at the posted rate?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Yes, Apply",
          onPress: async () => {
            try {
              await createApplication.mutateAsync({
                hire_request_id: job.id,
                type: "apply",
              });
              router.back();
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleOpenOffer = () => {
    setOfferAmount("");
    setIsOfferModalVisible(true);
  };

  const handleSendOffer = async () => {
    if (!job) return;
    if (!offerAmount.trim() || isNaN(Number(offerAmount)) || Number(offerAmount) < 1) {
      Alert.alert("Error", "Please enter a valid amount.");
      return;
    }

    setIsSendingOffer(true);
    try {
      await createApplication.mutateAsync({
        hire_request_id: job.id,
        type: "offer",
        offered_amount: Number(offerAmount),
      });
      setIsOfferModalVisible(false);
      setOfferAmount("");
      router.back();
    } catch (e) {
    } finally {
      setIsSendingOffer(false);
    }
  };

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

  if (!job) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.header}>
          <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Not Found</Text>
          <View style={styles.headerSide} />
        </View>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: theme.textSecondary }}>Job not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const acceptOffers = job.accept_offers === true;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Job Details</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.title}>{job.title}</Text>
          <View style={styles.payBadge}>
            <Text style={styles.payText}>{formatPayment(job.budget_amount, job.payment_type)}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{job.description}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Required Skills</Text>
          <View style={styles.skillsRow}>
            {job.skills?.map((skill: string) => (
              <View key={skill} style={styles.skillChip}>
                <Text style={styles.skillChipText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Schedule</Text>

          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={18} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Work Period</Text>
              <Text style={styles.infoValue}>
                {job.start_date}
                {job.end_date ? ` - ${job.end_date}` : " (One day)"}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={18} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Daily Working Hours</Text>
              <Text style={styles.infoValue}>
                {formatTime(job.work_start_time)} - {formatTime(job.work_end_time)}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={18} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{job.location || "N/A"}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Posted By</Text>
          <View style={styles.farmerRow}>
            <AppImage
              src={job.farmer?.avatar}
              style={styles.farmerAvatar}
              fallbackText={job.farmer?.name?.charAt(0) || "?"}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.farmerName}>{job.farmer?.name || "Unknown"}</Text>
              <Text style={styles.farmerPhone}>{job.farmer?.phone || "N/A"}</Text>
            </View>
            <View style={styles.contactBtns}>
              <Pressable style={styles.contactBtn} onPress={handleMsg}>
                <Ionicons name="chatbubble-outline" size={16} color={theme.accentPrimary} />
              </Pressable>
              <Pressable style={styles.contactBtn} onPress={handleCall}>
                <Ionicons name="call-outline" size={16} color={theme.accentPrimary} />
              </Pressable>
            </View>
          </View>
          <Text style={styles.postedDate}>Posted on {job.created_at}</Text>
        </View>

        {acceptOffers ? (
          <View style={{ flexDirection: "row", gap: 12 }}>
            <Pressable style={[styles.offerBtn]} onPress={handleOpenOffer}>
              <Ionicons name="pricetag-outline" size={20} color={theme.accentPrimary} />
              <Text style={styles.offerBtnText}>Send Offer</Text>
            </Pressable>

            <Pressable
              style={[styles.applyBtn, isApplying && { opacity: 0.7 }]}
              onPress={handleApply}
              disabled={isApplying}
            >
              {isApplying ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
                  <Text style={styles.applyBtnText}>Apply Now</Text>
                </>
              )}
            </Pressable>
          </View>
        ) : (
          <Pressable
            style={[styles.applyBtn, isApplying && { opacity: 0.7 }]}
            onPress={handleApply}
            disabled={isApplying}
          >
            {isApplying ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
                <Text style={styles.applyBtnText}>Apply Now</Text>
              </>
            )}
          </Pressable>
        )}
      </ScrollView>

      {acceptOffers && (
        <Modal
          visible={isOfferModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setIsOfferModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Send Your Offer</Text>
              <Text style={styles.modalSubtitle}>
                Current posted rate: {formatPayment(job.budget_amount, job.payment_type)}
              </Text>
              <Text style={[styles.modalSubtitle, { fontSize: 12, marginTop: -8 }]}>
                Enter your desired rate for this job
              </Text>

              <TextInput
                style={[styles.modalInput, { textAlign: "center", fontSize: theme.fontLg }]}
                placeholder="e.g. 1400"
                placeholderTextColor={theme.textMuted}
                keyboardType="numeric"
                value={offerAmount}
                onChangeText={setOfferAmount}
                autoFocus
              />

              <View style={styles.modalBtnRow}>
                <Pressable
                  style={[styles.modalBtn, styles.modalBtnCancel]}
                  onPress={() => setIsOfferModalVisible(false)}
                  disabled={isSendingOffer}
                >
                  <Text style={styles.modalBtnTextCancel}>Cancel</Text>
                </Pressable>
                <Pressable
                  style={[styles.modalBtn, styles.modalBtnSubmit]}
                  onPress={handleSendOffer}
                  disabled={isSendingOffer}
                >
                  {isSendingOffer ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <Text style={styles.modalBtnTextSubmit}>Send Offer</Text>
                  )}
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </SafeAreaView>
  );
}
