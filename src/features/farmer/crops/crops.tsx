import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useFarmerCrops } from "@/hooks/useFarmerCrops";
import { createCropsStyles } from "./crops.styles";

type CropStatus = "pending" | "processing" | "completed" | "all";

export default function MyCropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropsStyles(theme), [theme]);
  
  const [status, setStatus] = useState<CropStatus>("all");

  const { 
    crops, 
    isLoading, 
    deleteCrop 
  } = useFarmerCrops(status === "all" ? undefined : status);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(farmer)" as never);
    }
  };

  const tabs: { key: CropStatus; label: string }[] = [
    { key: "all", label: "All Crops" },
    { key: "pending", label: "Pending" },
    { key: "processing", label: "Processing" },
    { key: "completed", label: "Completed" },
  ];

  const getStatusColor = (status: string) => {
    if (status === "pending") return theme.warning;
    if (status === "processing") return theme.accentPrimary;
    return theme.success;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Crops</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Horizontally Scrollable Tabs */}
      <View style={{ height: 60 }}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.tabsScrollContainer}
        >
          {tabs.map((tab) => {
            const selected = tab.key === status;
            return (
              <Pressable
                key={tab.key}
                style={[styles.tab, selected && styles.tabActive]}
                onPress={() => setStatus(tab.key)}
              >
                <Text style={[styles.tabText, selected && styles.tabTextActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={crops}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={() => router.push(`/crop-details?id=${item.id}`)}
          >
            <AppImage
              src={item.image}
              style={styles.cardImage}
              fallbackText={item.name.charAt(0)}
            />

            <View style={styles.cardInfo}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <Text style={styles.cropName}>{item.name}</Text>
                <View style={{ backgroundColor: getStatusColor(item.status) + "20", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 }}>
                  <Text style={{ color: getStatusColor(item.status), fontSize: 10, fontWeight: "bold", textTransform: "uppercase" }}>
                    {item.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.cropMeta}>
                Sowing: {formatDate(item.sowing_date)}
              </Text>
              <Text style={styles.cropMeta}>
                Harvest: {formatDate(item.expected_harvest_date || "")}
              </Text>
            </View>

            <Ionicons
              name="arrow-forward"
              size={20}
              color={theme.accentPrimary}
            />
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="leaf-outline"
                size={30}
                color={theme.accentPrimary}
              />
            </View>
            <Text style={styles.emptyTitle}>No crops here</Text>
            <Text style={styles.emptyText}>
              Crops you add will appear in this list.
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => router.push("/(farmer)/add-crop")}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Add Crop</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
