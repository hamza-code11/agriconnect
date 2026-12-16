import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Platform,
  Pressable,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMachineries } from "@/hooks/useMachineries";
import { bookingService } from "@/services/booking.service";
import { createMyMachineryStyles } from "./my-machinery.styles";

type TabType = "available" | "booked";

export default function MyMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyMachineryStyles(theme), [theme]);
  const queryClient = useQueryClient();

  const params = useLocalSearchParams();

  const [activeTab, setActiveTab] = useState<TabType>(
    params.tab === "booked" ? "booked" : "available"
  );

  const {
    machineries,
    isLoading,
    updateMachinery,
    isUpdating,
    deleteMachinery,
    releaseBooking,
  } = useMachineries();

  // Modal States
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedMachineId, setSelectedMachineId] = useState<number | null>(null);

  // Step 1: Code Verification
  const [codeInput, setCodeInput] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedData, setVerifiedData] = useState<any>(null);

  // Step 2: Booking Details
  const [startDate, setStartDate] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [daysInput, setDaysInput] = useState("");
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (params.tab === "booked") setActiveTab("booked");
    else if (params.tab === "available") setActiveTab("available");
  }, [params.tab]);

  const filteredMachineries = useMemo(() => {
    return machineries.filter((m: any) =>
      activeTab === "available" ? m.status === "available" : m.status === "booked"
    );
  }, [machineries, activeTab]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)" as never);
  };

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setStartDate(formatLocalDate(selectedDate));
    }
  };

  const handleToggleAvailability = async (machine: any) => {
    if (machine.status === "available") {
      setSelectedMachineId(machine.id);
      setCodeInput("");
      setVerifiedData(null);
      setStartDate("");
      setDaysInput("");
      setIsModalVisible(true);
    } else {
      Alert.alert(
        "Release Machinery?",
        "This will cancel the active booking and mark the machinery as available.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Release",
            style: "destructive",
            onPress: async () => {
              try {
                await releaseBooking(machine.id);
              } catch (e) {}
            },
          },
        ]
      );
    }
  };

  // 🔥 FIX 1: Verify karo ke code is selected machine ka hai
  const handleVerifyCode = async () => {
    if (!codeInput.trim()) {
      Alert.alert("Error", "Please enter the booking code.");
      return;
    }

    setIsVerifying(true);
    try {
      const data = await bookingService.verifyCode(codeInput);
      
      // 🔥 Check: Kya ye code is machine ka hai?
      if (data.machinery.id !== selectedMachineId) {
        Alert.alert(
          "Wrong Machine", 
          "This code is for a different machine. Please toggle ON the correct machine."
        );
        setIsVerifying(false);
        return;
      }
      
      setVerifiedData(data);
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.message || "Invalid booking code.");
    } finally {
      setIsVerifying(false);
    }
  };

  // 🔥 FIX 2: Booking confirm hone par React Query invalidate karo
  const handleConfirmBooking = async () => {
    if (!startDate) {
      Alert.alert("Error", "Please select start date.");
      return;
    }
    if (!daysInput.trim() || isNaN(Number(daysInput)) || Number(daysInput) < 1) {
      Alert.alert("Error", "Please enter valid number of days.");
      return;
    }

    setIsConfirming(true);
    try {
      await bookingService.createBooking({
        code: codeInput,
        start_date: startDate,
        total_days: Number(daysInput),
      });

      Alert.alert("Success", "Booking confirmed successfully!");
      setIsModalVisible(false);
      
      // 🔥 Yahan React Query invalidate karo — ye masla fix karega
      queryClient.invalidateQueries({ queryKey: ["machineries"] });
      queryClient.invalidateQueries({ queryKey: ["machinery-details"] });
      
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.message || "Failed to confirm booking.");
    } finally {
      setIsConfirming(false);
    }
  };

  const handleDelete = (id: number, name: string) => {
    Alert.alert(
      "Delete Machinery",
      `Are you sure you want to delete "${name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteMachinery(id);
            } catch (e) {}
          },
        },
      ]
    );
  };

  const renderMachineryCard = ({ item }: any) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(machinery)/machinery-details?id=${item.id}` as never)}
    >
      <View style={styles.cardRow}>
        <View style={styles.imageContainer}>
          <AppImage
            src={item.image}
            style={styles.cardImage}
            fallbackText={item.name.charAt(0)}
          />
        </View>

        <View style={styles.detailsCol}>
          <View style={styles.topRow}>
            <Text style={styles.machineName}>{item.name}</Text>
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={theme.textSecondary} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceText}>PKR {Number(item.price_per_day).toLocaleString()}</Text>
            <Text style={styles.priceUnit}>/ day</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionRow}>
        <View style={styles.statusRow}>
          <Text
            style={[
              styles.statusText,
              { color: item.status === "available" ? theme.success : theme.warning },
            ]}
          >
            {item.status === "available"
              ? "Available"
              : `Booked (${item.booked_days} Days)`}
          </Text>
          <Switch
            value={item.status === "booked"}
            onValueChange={() => handleToggleAvailability(item)}
            trackColor={{ false: theme.borderColor, true: theme.warning }}
            thumbColor={theme.textOnImage}
            disabled={isUpdating}
          />
        </View>

        <View style={styles.buttonsRow}>
          <Pressable
            style={styles.editBtn}
            onPress={() => router.push(`/(machinery)/edit-machinery?id=${item.id}` as never)}
          >
            <Text style={styles.editBtnText}>Edit</Text>
          </Pressable>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => handleDelete(item.id, item.name)}
          >
            <Text style={styles.deleteBtnText}>Remove</Text>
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
        <Text style={styles.headerTitle}>My Machinery</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.tabsContainer}>
        <Pressable
          style={[styles.tabBtn, activeTab === "available" && styles.tabBtnActive]}
          onPress={() => setActiveTab("available")}
        >
          <Text style={[styles.tabText, activeTab === "available" && styles.tabTextActive]}>
            Available
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tabBtn, activeTab === "booked" && styles.tabBtnActive]}
          onPress={() => setActiveTab("booked")}
        >
          <Text style={[styles.tabText, activeTab === "booked" && styles.tabTextActive]}>
            Booked
          </Text>
        </Pressable>
      </View>

      {isLoading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.accentPrimary} />
        </View>
      ) : (
        <FlatList
          data={filteredMachineries}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={renderMachineryCard}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="construct-outline" size={48} color={theme.textMuted} />
              <Text style={styles.emptyText}>No {activeTab} machinery found.</Text>
            </View>
          }
        />
      )}

      <Pressable
        style={styles.addBtn}
        onPress={() => router.push("/(machinery)/add-machinery" as never)}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>

      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {!verifiedData && (
              <>
                <Text style={styles.modalTitle}>Verify Booking Code</Text>
                <Text style={styles.modalSubtitle}>
                  Ask farmer for their booking code
                </Text>

                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. AGR-82541"
                  placeholderTextColor={theme.textMuted}
                  value={codeInput}
                  onChangeText={setCodeInput}
                  autoCapitalize="characters"
                  autoFocus
                />

                <View style={styles.modalBtnRow}>
                  <Pressable
                    style={[styles.modalBtn, styles.modalBtnCancel]}
                    onPress={() => setIsModalVisible(false)}
                  >
                    <Text style={styles.modalBtnTextCancel}>Cancel</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.modalBtn, styles.modalBtnSubmit]}
                    onPress={handleVerifyCode}
                    disabled={isVerifying}
                  >
                    {isVerifying ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <Text style={styles.modalBtnTextSubmit}>Verify</Text>
                    )}
                  </Pressable>
                </View>
              </>
            )}

            {verifiedData && (
              <>
                <View style={{ alignItems: "center", marginBottom: 16 }}>
                  <Ionicons name="checkmark-circle" size={40} color={theme.success} />
                  <Text style={[styles.modalTitle, { marginTop: 8 }]}>Code Verified!</Text>
                </View>

                <View
                  style={{
                    backgroundColor: theme.bgSecondary,
                    padding: 12,
                    borderRadius: 8,
                    marginBottom: 16,
                    gap: 4,
                  }}
                >
                  <Text style={{ fontSize: 12, color: theme.textSecondary }}>Farmer</Text>
                  <Text style={{ fontSize: 16, fontFamily: theme.bold, color: theme.textPrimary }}>
                    {verifiedData.farmer.name}
                  </Text>
                  <Text style={{ fontSize: 13, color: theme.textSecondary }}>
                    📞 {verifiedData.farmer.phone}
                  </Text>
                  <Text style={{ fontSize: 13, color: theme.textSecondary }}>
                    🚜 {verifiedData.machinery.name}
                  </Text>
                </View>

                <Text style={[styles.modalSubtitle, { textAlign: "left", marginBottom: 4 }]}>
                  Start Date
                </Text>
                <TouchableOpacity
                  style={[
                    styles.modalInput,
                    { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
                  ]}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text style={{ color: startDate ? theme.textPrimary : theme.textMuted }}>
                    {startDate || "Select Start Date"}
                  </Text>
                  <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
                </TouchableOpacity>

                {showDatePicker && (
                  <DateTimePicker
                    value={startDate ? new Date(startDate) : new Date()}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    onChange={onDateChange}
                    minimumDate={new Date()}
                  />
                )}

                <Text
                  style={[
                    styles.modalSubtitle,
                    { textAlign: "left", marginBottom: 4, marginTop: 12 },
                  ]}
                >
                  Number of Days
                </Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. 5"
                  placeholderTextColor={theme.textMuted}
                  keyboardType="numeric"
                  value={daysInput}
                  onChangeText={setDaysInput}
                />

                <View style={styles.modalBtnRow}>
                  <Pressable
                    style={[styles.modalBtn, styles.modalBtnCancel]}
                    onPress={() => {
                      setVerifiedData(null);
                      setCodeInput("");
                    }}
                  >
                    <Text style={styles.modalBtnTextCancel}>Back</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.modalBtn, styles.modalBtnSubmit]}
                    onPress={handleConfirmBooking}
                    disabled={isConfirming}
                  >
                    {isConfirming ? (
                      <ActivityIndicator color="#fff" size="small" />
                    ) : (
                      <Text style={styles.modalBtnTextSubmit}>Confirm</Text>
                    )}
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
