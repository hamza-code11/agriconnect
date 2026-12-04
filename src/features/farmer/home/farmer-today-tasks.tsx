import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type IconName = keyof typeof Ionicons.glyphMap;

type Task = {
  id: string;
  title: string;
  detail: string;
  icon: IconName;
  done: boolean;
};

const INITIAL_TASKS: Task[] = [
  {
    id: "irrigate",
    title: "Irrigate wheat field",
    detail: "Wheat • 6:00 AM",
    icon: "water-outline",
    done: true,
  },
  {
    id: "spray",
    title: "Spray pesticide",
    detail: "Cotton • 10:00 AM",
    icon: "flask-outline",
    done: false,
  },
  {
    id: "inspect",
    title: "Check for pests",
    detail: "Rice • 12:00 PM",
    icon: "bug-outline",
    done: false,
  },
  {
    id: "fertilizer",
    title: "Apply fertilizer",
    detail: "Maize • 4:00 PM",
    icon: "basket-outline",
    done: false,
  },
];

export default function FarmerTodayTasks() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const doneCount = tasks.filter((t) => t.done).length;

  const toggle = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Tasks</Text>
        <View style={styles.countPill}>
          <Text style={styles.countText}>
            {doneCount}/{tasks.length} done
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        {tasks.map((task, index) => (
          <Pressable
            key={task.id}
            style={({ pressed }) => [
              styles.row,
              index < tasks.length - 1 && styles.rowDivider,
              pressed && styles.pressed,
            ]}
            onPress={() => toggle(task.id)}
          >
            <View style={styles.iconBox}>
              <Ionicons
                name={task.icon}
                size={20}
                color={task.done ? theme.textLight : theme.textSecondary}
              />
            </View>

            <View style={styles.textBlock}>
              <Text
                style={[styles.taskTitle, task.done && styles.taskTitleDone]}
                numberOfLines={1}
              >
                {task.title}
              </Text>
              <Text style={styles.taskDetail} numberOfLines={1}>
                {task.detail}
              </Text>
            </View>

            <View style={[styles.checkbox, task.done && styles.checkboxDone]}>
              {task.done && (
                <Ionicons
                  name="checkmark"
                  size={14}
                  color={theme.textOnImage}
                />
              )}
            </View>
          </Pressable>
        ))}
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
    pressed: {
      opacity: 0.7,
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

