import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

// Active Jobs Mock Data
const ACTIVE_JOBS = [
  {
    id: "1",
    title: "Wheat Harvesting",
    farmerName: "Ramesh Kumar",
    location: "Chak 45, Punjab",
    time: "Today, 8:00 AM - 5:00 PM",
    pay: "Rs. 1500 / day",
  },
  {
    id: "2",
    title: "Tractor Driving",
    farmerName: "Suresh Patel",
    location: "Village Khera",
    time: "Tomorrow, 9:00 AM - 4:00 PM",
    pay: "Rs. 2000 / day",
  },
  {
    id: "3",
    title: "Cotton Picking",
    farmerName: "Ali Ahmed",
    location: "Bhakkar Road",
    time: "Today, 7:00 AM - 12:00 PM",
    pay: "Rs. 1000 / day",
  },
];

export default function LabourActiveJobs() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Modal States
  const [isOfferModalVisible, setIsOfferModalVisible] = useState(false);
  const [selectedJob, setSelectedJob] = useState<typeof ACTIVE_JOBS[0] | null>(null);
  const [offerAmount, setOfferAmount] = useState("");

  const handleDirectApply = (jobId: string) => {
    router.push(`/(labour)/job-details?id=${jobId}` as never);
  };

  const handleOpenOfferModal = (job: typeof ACTIVE_JOBS[0]) => {
    setSelectedJob(job);
    setOfferAmount("");
    setIsOfferModalVisible(true);
  };

  const handleSubmitOffer = () => {
    if (!offerAmount.trim()) return;
    console.log(`Offer of Rs. ${offerAmount} sent for job: ${selectedJob?.title}`);
    setIsOfferModalVisible(false);
    // Yahan success message ya API call laga sakte hain
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Active Jobs</Text>
        <Pressable onPress={() => router.push("/(labour)/(tabs)/my-jobs" as never)}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      {/* Jobs Map */}
      {ACTIVE_JOBS.map((job) => (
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
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.farmerName}>{job.farmerName}</Text>
            </View>
            <View style={styles.payBadge}>
              <Text style={styles.payText}>{job.pay}</Text>
            </View>
          </View>

          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={16} color={theme.textMuted} />
              <Text style={styles.detailText}>{job.location}</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="time-outline" size={16} color={theme.textMuted} />
              <Text style={styles.detailText}>{job.time}</Text>
            </View>
          </View>

          {/* Footer with Buttons */}
          <View style={styles.cardFooter}>
            <View style={styles.actionButtonsRow}>
              <Pressable 
                style={styles.offerBtn} 
                onPress={() => handleOpenOfferModal(job)}
              >
                <Text style={styles.offerBtnText}>Offer</Text>
              </Pressable>
              <Pressable 
                style={styles.applyBtn} 
                onPress={() => handleDirectApply(job.id)}
              >
                <Text style={styles.applyBtnText}>Apply Now</Text>
              </Pressable>
            </View>
          </View>
        </Pressable>
      ))}

      {/* --- OFFER MODAL --- */}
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
              Enter your desired daily rate for {selectedJob?.title}
            </Text>

            <TextInput
              style={[styles.modalInput, { textAlign: "center", fontSize: theme.fontLg }]}
              placeholder="e.g. 1400"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={offerAmount}
              onChangeText={setOfferAmount}
            />

            <View style={styles.modalBtnRow}>
              <Pressable 
                style={[styles.modalBtn, styles.modalBtnCancel]} 
                onPress={() => setIsOfferModalVisible(false)}
              >
                <Text style={styles.modalBtnTextCancel}>Cancel</Text>
              </Pressable>
              <Pressable 
                style={[styles.modalBtn, styles.modalBtnSubmit]} 
                onPress={handleSubmitOffer}
              >
                <Text style={styles.modalBtnTextSubmit}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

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
    },
    detailText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    cardFooter: {
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "center",
    },
    
    // --- Action Buttons Styles ---
    actionButtonsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    offerBtn: {
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderFocus,
    },
    offerBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    applyBtn: {
      backgroundColor: theme.accentPrimary,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
    },
    applyBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },

    // --- Modal Styles ---
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacingMd,
    },
    modalContainer: {
      width: "100%",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusXl,
      padding: theme.spacingLg,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 20,
      elevation: 10,
    },
    modalTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      marginBottom: theme.spacingXs,
      textAlign: "center",
    },
    modalSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
      marginBottom: theme.spacingLg,
    },
    modalInput: {
      backgroundColor: theme.bgInput,
      borderRadius: theme.radiusMd,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: theme.spacingLg,
    },
    modalBtnRow: {
      flexDirection: "row",
      gap: theme.spacingMd,
    },
    modalBtn: {
      flex: 1,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusMd,
      alignItems: "center",
      justifyContent: "center",
    },
    modalBtnCancel: {
      backgroundColor: theme.bgSecondary,
    },
    modalBtnSubmit: {
      backgroundColor: theme.accentPrimary,
    },
    modalBtnTextCancel: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    modalBtnTextSubmit: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
  });

  