import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { centralLabourJobs } from "@/data/mockLabourJobs";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createMyLabourJobsStyles } from "./my-labour-jobs.styles";

export default function MyLabourJobsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyLabourJobsStyles(theme), [theme]);
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((prev) => prev + 1);
    }, [])
  );

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Labour Jobs</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={centralLabourJobs}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable 
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
            onPress={() => router.push(`/labour-details?id=${item.id}`)}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.workType}>{item.workType}</Text>
              <View
                style={[
                  styles.statusBadge,
                  item.status === "Open" ? styles.badgeOpen : styles.badgeClosed,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === "Open" ? styles.textOpen : styles.textClosed,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            <View style={styles.cardBody}>
              <View style={styles.infoRow}>
                <Ionicons name="people-outline" size={16} color={theme.textSecondary} />
                <Text style={styles.infoText}>{item.workersRequired} Workers Required</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="calendar-outline" size={16} color={theme.textSecondary} />
                <Text style={styles.infoText}>Date: {item.requiredDate}</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.postedOn}>{item.postedOn}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                {/* Seedha Price Show Hoga (Negotiable nahi) */}
                <View style={styles.priceTag}>
                  <Text style={styles.priceText}>PKR {item.offeredPrice}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
              </View>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="briefcase-outline" size={30} color={theme.accentPrimary} />
            </View>
            <Text style={styles.emptyTitle}>No jobs posted yet</Text>
            <Text style={styles.emptyText}>
              Your labour requests will appear here.
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push("/hire-labour")} 
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>Post New Request</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}