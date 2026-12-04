import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createJobsStyles } from "./jobs.styles";

// ... (Aapka MOCK_JOBS aur Job type yahan waise hi rahega) ...
type Job = {
  id: string;
  title: string;
  farmerName: string;
  location: string;
  distance: string;
  pay: string;
  duration: string;
  type: string;
  postedAt: string;
};

const MOCK_JOBS: Job[] = [
  { id: "1", title: "Wheat Harvesting", farmerName: "Ramesh Kumar", location: "Chak 45, Punjab", distance: "2 km away", pay: "Rs. 1500 / day", duration: "2 Days", type: "Harvesting", postedAt: "2h ago" },
  { id: "2", title: "Tractor Driving", farmerName: "Suresh Patel", location: "Village Khera", distance: "5 km away", pay: "Rs. 2000 / day", duration: "1 Day", type: "Driving", postedAt: "5h ago" },
  { id: "3", title: "Cotton Picking", farmerName: "Ali Ahmed", location: "Bhakkar Road", distance: "8 km away", pay: "Rs. 1000 / day", duration: "3 Days", type: "Picking", postedAt: "1d ago" },
  { id: "4", title: "Land Preparation", farmerName: "Gurpreet Singh", location: "Model Town", distance: "3 km away", pay: "Rs. 1200 / day", duration: "1 Day", type: "Ploughing", postedAt: "1d ago" },
];

export default function JobsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createJobsStyles(theme), [theme]);
  const [searchQuery, setSearchQuery] = useState("");

  // --- Offer Modal State ---
  const [isOfferModalVisible, setIsOfferModalVisible] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [offerAmount, setOfferAmount] = useState("");

  const filteredJobs = MOCK_JOBS.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const handleDirectApply = (job: Job) => {
    router.push(`/(labour)/job-details?id=${job.id}` as never);
  };

  const handleOpenOfferModal = (job: Job) => {
    setSelectedJob(job);
    setOfferAmount("");
    setIsOfferModalVisible(true);
  };

  const handleSubmitOffer = () => {
    if (!offerAmount.trim()) return;
    console.log(`Offer of Rs. ${offerAmount} sent for job: ${selectedJob?.title}`);
    setIsOfferModalVisible(false);
  };

  const renderJobCard = ({ item }: { item: Job }) => (
    <Pressable style={styles.card} onPress={() => router.push(`/(labour)/job-details?id=${item.id}` as never)}>
      <View style={styles.cardHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <Text style={styles.farmerName}>By {item.farmerName}</Text>
        </View>
        <View style={styles.payBadge}>
          <Text style={styles.payText}>{item.pay}</Text>
        </View>
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Ionicons name="location-outline" size={16} color={theme.textMuted} />
          <Text style={styles.detailText}>{item.location} ({item.distance})</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color={theme.textMuted} />
          <Text style={styles.detailText}>{item.duration}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{item.type}</Text>
          </View>
          <Text style={styles.postedAt}>{item.postedAt}</Text>
        </View>
        
        <View style={styles.actionButtonsRow}>
          <Pressable style={styles.offerBtn} onPress={() => handleOpenOfferModal(item)}>
            <Text style={styles.offerBtnText}>Offer</Text>
          </Pressable>
          <Pressable style={styles.applyBtn} onPress={() => handleDirectApply(item)}>
            <Text style={styles.applyBtnText}>Apply Now</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        
        <Text style={styles.headerTitle}>Available Jobs</Text>
        
        {/* 👇 BUTTON KO NAYE PAGE PAR BHEJ DIYA 👇 */}
        <Pressable 
          style={styles.availabilityBtn} 
          onPress={() => router.push("/(labour)/set-availability" as never)}
        >
          <Text style={styles.availabilityBtnText}>Set Availability</Text>
        </Pressable>
      </View>

      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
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
            <Text style={styles.emptyText}>No jobs found.</Text>
          </View>
        }
      />

      {/* --- OFFER MODAL (Same as before) --- */}
      <Modal visible={isOfferModalVisible} transparent animationType="fade" onRequestClose={() => setIsOfferModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Send Your Offer</Text>
            <Text style={styles.modalSubtitle}>Enter your desired daily rate for {selectedJob?.title}</Text>

            <TextInput
              style={[styles.modalInput, { textAlign: "center", fontSize: theme.fontLg }]}
              placeholder="e.g. 1400"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={offerAmount}
              onChangeText={setOfferAmount}
            />

            <View style={styles.modalBtnRow}>
              <Pressable style={[styles.modalBtn, styles.modalBtnCancel]} onPress={() => setIsOfferModalVisible(false)}>
                <Text style={styles.modalBtnTextCancel}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.modalBtn, styles.modalBtnSubmit]} onPress={handleSubmitOffer}>
                <Text style={styles.modalBtnTextSubmit}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}