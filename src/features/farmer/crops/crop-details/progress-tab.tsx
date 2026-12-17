// src/features/farmer/crops/tabs/progress-tab.tsx
import { useAppTheme } from "@/hooks/use-app-theme";
import { Ionicons } from "@expo/vector-icons";
import { useQueryClient } from "@tanstack/react-query";
import * as Notifications from "expo-notifications";
import { useEffect, useMemo } from "react";
import { Pressable, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { createCropDetailsStyles } from "./crop-details.styles";

export default function ProgressTab({ crop, tasks, onToggleTask, onDeleteTask }: any) {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailsStyles(theme), [theme]);
  const queryClient = useQueryClient();

  // Notification aate hi (ya tap karte hi) tasks wali saari queries refresh
  useEffect(() => {
    const refreshTasks = () => {
      queryClient.invalidateQueries({
        predicate: (q) => JSON.stringify(q.queryKey).toLowerCase().includes("task"),
      });
    };

    const receivedSub = Notifications.addNotificationReceivedListener((notification) => {
      const data = notification.request.content.data;
      if (data?.type === "task_reminder") refreshTasks();
    });

    const responseSub = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;
      if (data?.type === "task_reminder") refreshTasks();
    });

    return () => {
      receivedSub.remove();
      responseSub.remove();
    };
  }, [queryClient]);

  // 1. Date Formatting Helper
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // 2. Time Formatting Helper
  const formatTime = (timeString: string | null) => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // 🔥 Dynamic progress based on sowing_date → expected_harvest_date
  const progress = useMemo(() => {
    if (!crop?.sowing_date) return 0;

    const start = new Date(crop.sowing_date).getTime();
    const end = crop?.expected_harvest_date
      ? new Date(crop.expected_harvest_date).getTime()
      : null;
    const now = Date.now();

    // Agar harvest date nahi hai → agar sowing date guzar gayi toh 50% (processing), warna 0%
    if (!end) {
      return now >= start ? 50 : 0;
    }

    // Harvest date bhi hai → calculate percentage
    if (now >= end) return 100; // harvest time ho gaya
    if (now <= start) return 0; // abhi sow nahi hua

    const total = end - start;
    const elapsed = now - start;
    return Math.round((elapsed / total) * 100);
  }, [crop?.sowing_date, crop?.expected_harvest_date]);

  // Status label based on progress
  const statusLabel =
    progress >= 100 ? "completed" : progress > 0 ? "processing" : "pending";

  // Circle progress dimensions
  const circleSize = 110;
  const strokeWidth = 10;
  const radius = (circleSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>Crop Progress</Text>

      <View style={styles.progressCard}>
        {/* Dynamic circle progress ring */}
        <View style={{ alignItems: "center", justifyContent: "center" }}>
          <View style={{ width: circleSize, height: circleSize, alignItems: "center", justifyContent: "center" }}>
            <Svg width={circleSize} height={circleSize}>
              {/* Background track */}
              <Circle
                cx={circleSize / 2}
                cy={circleSize / 2}
                r={radius}
                stroke={`${theme.accentPrimary}20`}
                strokeWidth={strokeWidth}
                fill="none"
              />
              {/* Progress arc */}
              <Circle
                cx={circleSize / 2}
                cy={circleSize / 2}
                r={radius}
                stroke={theme.accentPrimary}
                strokeWidth={strokeWidth}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                transform={`rotate(-90 ${circleSize / 2} ${circleSize / 2})`}
              />
            </Svg>
            {/* Center text */}
            <View
              style={{
                position: "absolute",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={styles.circlePercent}>{progress}%</Text>
              <Text style={styles.circleStatus}>{statusLabel}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoList}>
          <View style={styles.infoRow}>
            <Ionicons name="leaf-outline" size={16} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Crop Type</Text>
              <Text style={styles.infoValue}>{crop.crop_type}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={16} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Sowing Date</Text>
              <Text style={styles.infoValue}>{formatDate(crop.sowing_date)}</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={16} color={theme.accentPrimary} />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>Expected Harvest</Text>
              <Text style={styles.infoValue}>{formatDate(crop.expected_harvest_date)}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{ marginTop: theme.spacingMd }}>
        <Text style={styles.sectionTitle}>Tasks</Text>
        {tasks.length === 0 ? (
          <Text style={styles.infoLabel}>No tasks added yet.</Text>
        ) : (
          tasks.map((t: any) => {
            const isCompleted =
              t.is_completed === true ||
              t.is_completed === 1 ||
              t.is_completed === "1" ||
              t.is_completed === "true";

            return (
              <View key={t.id} style={[styles.progressCard, { padding: theme.spacingMd }]}>
                <Pressable
                  onPress={() => onToggleTask(t.id)}
                  hitSlop={10}
                  style={{ padding: 4 }}
                >
                  <Ionicons
                    name={isCompleted ? "checkmark-circle" : "ellipse-outline"}
                    size={26}
                    color={isCompleted ? theme.success : theme.accentPrimary}
                  />
                </Pressable>

                <View style={styles.infoTextGroup}>
                  <Text
                    style={[
                      styles.infoValue,
                      isCompleted && { textDecorationLine: "line-through", color: theme.textMuted },
                    ]}
                  >
                    {t.title}
                  </Text>
                  <Text style={styles.infoLabel}>
                    {t.type === "one_time"
                      ? formatDate(t.due_date)
                      : `${formatDate(t.start_date)} to ${formatDate(t.end_date)}`}
                    {" at "}
                    {formatTime(t.task_time)}
                  </Text>
                </View>

                <Pressable onPress={() => onDeleteTask(t.id)} hitSlop={10} style={{ padding: 4 }}>
                  <Ionicons name="trash-outline" size={20} color={theme.danger} />
                </Pressable>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}
