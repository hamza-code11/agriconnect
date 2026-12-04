import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { centralCrops } from "../../../data/mockCrops";
import { createCropsStyles } from "./crops.styles";

type CropStatus = "active" | "completed";

export default function MyCropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropsStyles(theme), [theme]);
  const [status, setStatus] = useState<CropStatus>("active");
  const [refreshKey, setRefreshKey] = useState(0);

  // Jab bhi screen focus ho, data refresh karo (taaki edit/add se update ho)
  useFocusEffect(
    useCallback(() => {
      setRefreshKey((prev) => prev + 1);
    }, [])
  );

  const activeCount = centralCrops.filter((c) => c.status === "active").length;
  
  // refreshKey dependency se filtered data update hoga
  const filtered = useMemo(
    () => centralCrops.filter((c) => c.status === status),
    [status, refreshKey]
  );

  const tabs: { key: CropStatus; label: string }[] = [
    { key: "active", label: `Active (${activeCount})` },
    { key: "completed", label: "Completed" },
  ];

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(farmer)" as never);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Crops</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.tabs}>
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
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()} // Number ko string banaya key ke liye
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
            onPress={() => router.push(`/crop-details?id=${item.id}`)} // Direct string path
          >
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.cardImage, styles.cardFallback]}>
                <Ionicons name="leaf" size={32} color={theme.accentPrimary} />
              </View>
            )}

            <View style={styles.cardInfo}>
              <Text style={styles.cropName}>{item.name}</Text>
              <Text style={styles.cropMeta}>
                Sowing: {item.sowingDate}
              </Text>
              <Text style={styles.cropMeta}>
                Expected Harvest: {item.expectedHarvest}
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
          onPress={() => router.push("/add-crop")}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Add Crop</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}