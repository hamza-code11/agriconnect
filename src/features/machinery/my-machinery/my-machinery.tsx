import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router"; // 👈 useLocalSearchParams import kiya
import { useEffect, useMemo, useState } from "react"; // 👈 useEffect import kiya
import { FlatList, Image, Modal, Pressable, Switch, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createMyMachineryStyles } from "./my-machinery.styles";

// Mock Data
const INITIAL_MACHINERY = [
  // ... (Aapka mock data same rahega)
  {
    id: "1",
    name: "John Deere Tractor",
    type: "Tractor",
    location: "Chak 45, Punjab",
    pricePerDay: 5000,
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1c?q=80&w=400&auto=format&fit=crop",
    isAvailable: true,
    bookedDays: 0,
  },
  {
    id: "2",
    name: "Rotavator 6ft",
    type: "Rotavator",
    location: "Chak 45, Punjab",
    pricePerDay: 1500,
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=400&auto=format&fit=crop",
    isAvailable: false,
    bookedDays: 5,
  },
  {
    id: "3",
    name: "Combine Harvester",
    type: "Harvester",
    location: "Village Khera",
    pricePerDay: 12000,
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1c?q=80&w=400&auto=format&fit=crop",
    isAvailable: false,
    bookedDays: 2,
  },
];

type TabType = "available" | "booked";

export default function MyMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyMachineryStyles(theme), [theme]);
  
  // 👇 URL se tab read kar rahe hain
  const params = useLocalSearchParams();
  
  const [machineryList, setMachineryList] = useState(INITIAL_MACHINERY);
  const [activeTab, setActiveTab] = useState<TabType>(
    params.tab === "booked" ? "booked" : "available" // Initial state URL se
  );

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(null);
  const [daysInput, setDaysInput] = useState("");

  // 👇 Agar URL change ho (same screen par), toh tab update ho jaye
  useEffect(() => {
    if (params.tab === "booked") {
      setActiveTab("booked");
    } else if (params.tab === "available") {
      setActiveTab("available");
    }
  }, [params.tab]);

  const filteredMachinery = machineryList.filter((item) =>
    activeTab === "available" ? item.isAvailable : !item.isAvailable
  );

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)" as never);
  };

  const handleToggleAvailability = (machineId: string, currentStatus: boolean) => {
    if (currentStatus) {
      setSelectedMachineId(machineId);
      setDaysInput("");
      setIsModalVisible(true);
    } else {
      setMachineryList((prev) =>
        prev.map((m) =>
          m.id === machineId ? { ...m, isAvailable: true, bookedDays: 0 } : m
        )
      );
    }
  };

  const handleSaveBooking = () => {
    if (!daysInput.trim() || isNaN(Number(daysInput))) return;
    
    setMachineryList((prev) =>
      prev.map((m) =>
        m.id === selectedMachineId
          ? { ...m, isAvailable: false, bookedDays: Number(daysInput) }
          : m
      )
    );
    setIsModalVisible(false);
  };

  const renderMachineryCard = ({ item }: { item: typeof INITIAL_MACHINERY[0] }) => (
    // ... (Aapka card UI same rahega)
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(machinery)/machinery-details?id=${item.id}` as never)}
    >
      <View style={styles.cardRow}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
        </View>

        <View style={styles.detailsCol}>
          <View style={styles.topRow}>
            <Text style={styles.machineName}>{item.name}</Text>
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>{item.type}</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={12} color={theme.textSecondary} />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceText}>PKR {item.pricePerDay.toLocaleString()}</Text>
            <Text style={styles.priceUnit}>/ day</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionRow}>
        <View style={styles.statusRow}>
          <Text
            style={[
              styles.statusText,
              { color: item.isAvailable ? theme.success : theme.warning },
            ]}
          >
            {item.isAvailable ? "Available" : `Booked (${item.bookedDays} Days)`}
          </Text>
          <Switch
            value={!item.isAvailable}
            onValueChange={() => handleToggleAvailability(item.id, item.isAvailable)}
            trackColor={{ false: theme.borderColor, true: theme.warning }}
            thumbColor={theme.textOnImage}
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
            onPress={() => console.log("Delete machinery:", item.id)}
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

      <FlatList
        data={filteredMachinery}
        keyExtractor={(item) => item.id}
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
            <Text style={styles.modalTitle}>Mark as Booked</Text>
            <Text style={styles.modalSubtitle}>
              For how many days is this machinery booked?
            </Text>

            <TextInput
              style={styles.modalInput}
              placeholder="e.g. 5"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={daysInput}
              onChangeText={setDaysInput}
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
                onPress={handleSaveBooking}
              >
                <Text style={styles.modalBtnTextSubmit}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}