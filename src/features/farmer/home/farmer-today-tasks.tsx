import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  AppState,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { api } from "@/lib/api";
import { onTasksChanged } from "@/lib/taskEvents";

type IconName = keyof typeof Ionicons.glyphMap;

type ApiTask = {
  id: number;
  title: string;
  type: "one_time" | "regular";
  task_time: string;
  is_completed: boolean | number;
  crop?: { id: number; name: string } | null;
};

const pickIcon = (title: string): IconName => {
  const t = title.toLowerCase();
  if (/(pani|water|irrigat|sinchai)/.test(t)) return "water-outline";
  if (/(spray|pesticide|dawa)/.test(t)) return "flask-outline";
  if (/(pest|keera|bug|inspect|check)/.test(t)) return "bug-outline";
  if (/(fertili|khad)/.test(t)) return "basket-outline";
  return "leaf-outline";
};

const formatTime = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h)) return time;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
};

export default function FarmerTodayTasks() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [tasks, setTasks] = useState<ApiTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setError(false);
      const res = await api.get("/tasks/today");
      setTasks(res.data?.data ?? []);
    } catch (e) {
      console.error("Failed to load today's tasks:", e);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // 1. Screen focus par
  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks]),
  );

  // 2. Task add/delete/toggle hone par foran
  useEffect(() => onTasksChanged(loadTasks), [loadTasks]);

  // 3. App background se wapas aane par
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") loadTasks();
    });
    return () => sub.remove();
  }, [loadTasks]);

  const doneCount = tasks.filter((t) => !!t.is_completed).length;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Tasks</Text>
        {!loading && !error && tasks.length > 0 && (
          <View style={styles.countPill}>
            <Text style={styles.countText}>
              {doneCount}/{tasks.length} done
            </Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        {loading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator color={theme.accentPrimary} />
          </View>
        ) : error ? (
          <Pressable style={styles.stateBox} onPress={loadTasks}>
            <Text style={styles.stateText}>
              Tasks load nahi huay. Dobara try karne ke liye tap karein.
            </Text>
          </Pressable>
        ) : tasks.length === 0 ? (
          <View style={styles.stateBox}>
            <Text style={styles.stateText}>Aaj koi task nahi hai.</Text>
          </View>
        ) : (
          tasks.map((task, index) => {
            const done = !!task.is_completed;
            return (
              <View
                key={task.id}
                style={[
                  styles.row,
                  index < tasks.length - 1 && styles.rowDivider,
                ]}
              >
                <View style={styles.iconBox}>
                  <Ionicons
                    name={pickIcon(task.title)}
                    size={20}
                    color={done ? theme.textLight : theme.textSecondary}
                  />
                </View>

                <View style={styles.textBlock}>
                  <Text
                    style={[styles.taskTitle, done && styles.taskTitleDone]}
                    numberOfLines={1}
                  >
                    {task.title}
                  </Text>
                  <Text style={styles.taskDetail} numberOfLines={1}>
                    {task.crop?.name ? `${task.crop.name} • ` : ""}
                    {formatTime(task.task_time)}
                  </Text>
                </View>

                <View style={[styles.checkbox, done && styles.checkboxDone]}>
                  {done && (
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color={theme.textOnImage}
                    />
                  )}
                </View>
              </View>
            );
          })
        )}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    section: {
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingMd,
      marginTop: theme.spacingLg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd + 1,
    },
    countPill: {
      paddingHorizontal: theme.spacingSm + 2,
      paddingVertical: 3,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.bgTertiary,
    },
    countText: {
      color: theme.textSecondary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontXs,
    },
    card: {
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderLight,
      shadowColor: theme.textPrimary,
      shadowOpacity: 0.05,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 2,
    },
    stateBox: {
      padding: theme.spacingMd,
      alignItems: "center",
      justifyContent: "center",
    },
    stateText: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm + 2,
      padding: theme.spacingSm + 4,
    },
    rowDivider: {
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    iconBox: {
      width: 38,
      height: 38,
      borderRadius: theme.radiusSm + 2,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
    },
    textBlock: {
      flex: 1,
      gap: 1,
    },
    taskTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm + 1,
    },
    taskTitleDone: {
      color: theme.textMuted,
      textDecorationLine: "line-through",
    },
    taskDetail: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    checkbox: {
      width: 22,
      height: 22,
      borderRadius: theme.radiusFull,
      borderWidth: 1.5,
      borderColor: theme.borderColor,
      alignItems: "center",
      justifyContent: "center",
    },
    checkboxDone: {
      backgroundColor: theme.accentPrimary,
      borderColor: theme.accentPrimary,
    },
  });


  