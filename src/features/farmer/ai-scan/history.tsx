// src/features/farmer/ai-scan/history.tsx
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
import { useCropScans } from "@/hooks/useAiScan";
import { createAiHistoryStyles } from "./ai-history.styles";

export default function AiHistoryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAiHistoryStyles(theme), [theme]);

  const { scans, isLoading, refetch } = useCropScans();
  const [refreshing, setRefreshing] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/ai-scan" as never);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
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
        <Text style={styles.headerTitle}>Scan History</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={scans}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={60} color={theme.textMuted} />
            <Text style={styles.emptyText}>No scans yet.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const isHealthy = item.is_healthy;

          return (
            <Pressable
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/(farmer)/result",
                  params: { id: String(item.id) },
                } as never)
              }
            >
              <AppImage src={item.image} style={styles.thumb} fallbackText="?" />
              <View style={styles.info}>
                <Text style={styles.cropName} numberOfLines={1}>
                  {item.crop_name || "Unknown"}
                </Text>
                <Text style={styles.diseaseName} numberOfLines={1}>
                  {item.disease_name || "Unknown"}
                </Text>
                <View style={styles.row}>
                  <View
                    style={[
                      styles.tag,
                      { backgroundColor: isHealthy ? theme.successLight : theme.dangerLight },
                    ]}
                  >
                    <Text
                      style={[
                        styles.tagText,
                        { color: isHealthy ? theme.success : theme.danger },
                      ]}
                    >
                      {isHealthy ? "Healthy" : "Disease"}
                    </Text>
                  </View>
                  <Text style={styles.confidence}>
                    {item.confidence.toFixed(1)}%
                  </Text>
                </View>
                <Text style={styles.date}>{item.created_at}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}
