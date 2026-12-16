import { useAppTheme } from "@/hooks/use-app-theme";
import { emitTasksChanged } from "@/lib/taskEvents";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useMemo, useState } from "react";
import { ActivityIndicator, Alert, Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { createCropDetailsStyles } from "./crop-details.styles";

export default function AddTaskTab({ cropId, onAddTask, isActionLoading }: any) {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailsStyles(theme), [theme]);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskType, setTaskType] = useState<"one_time" | "regular">("one_time");

  const [taskTime, setTaskTime] = useState(new Date(new Date().setHours(8, 0, 0, 0)));
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [dueDate, setDueDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [showPicker, setShowPicker] = useState<"none" | "due" | "start" | "end">("none");

  // 🔥 FIX: Local Date ko YYYY-MM-DD mein format karne ka sahi tareeqa
  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Mahine 0 se start hote hain
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPicker("none");
    if (selectedDate) {
      const formatted = formatLocalDate(selectedDate); // 👈 Yahan fix lagaya hai
      if (showPicker === "due") setDueDate(formatted);
      if (showPicker === "start") setStartDate(formatted);
      if (showPicker === "end") setEndDate(formatted);
    }
  };

  const onTimeChange = (event: DateTimePickerEvent, selectedTime?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selectedTime) {
      setTaskTime(selectedTime);
    }
  };

  const getDisplayTime = () => {
    return taskTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getBackendTime = () => {
    const hours = taskTime.getHours().toString().padStart(2, "0");
    const minutes = taskTime.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const handleSave = async () => {
    if (!taskTitle) return Alert.alert("Error", "Title is required.");
    if (taskType === "one_time" && !dueDate) return Alert.alert("Error", "Select Due Date.");
    if (taskType === "regular" && (!startDate || !endDate)) return Alert.alert("Error", "Select Start and End Dates.");

    try {
      await onAddTask({
        farmer_crop_id: cropId,
        title: taskTitle,
        type: taskType,
        task_time: getBackendTime(),
        due_date: taskType === "one_time" ? dueDate : null,
        start_date: taskType === "regular" ? startDate : null,
        end_date: taskType === "regular" ? endDate : null,
      });

      // Home ki "Today's Tasks" list refresh karo
      emitTasksChanged();

      // Reset
      setTaskTitle("");
      setTaskTime(new Date(new Date().setHours(8, 0, 0, 0)));
      setDueDate("");
      setStartDate("");
      setEndDate("");
    } catch (e) { }
  };


  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>Add New Task</Text>

      {/* Task Type Toggle */}
      <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
        {["one_time", "regular"].map((type) => (
          <Pressable
            key={type}
            style={{
              flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: "center",
              borderColor: taskType === type ? theme.accentPrimary : theme.borderColor,
              backgroundColor: taskType === type ? theme.accentUltraLight : theme.bgCard,
            }}
            onPress={() => setTaskType(type as any)}
          >
            <Text style={{ color: taskType === type ? theme.accentPrimary : theme.textSecondary, fontFamily: theme.semiBold }}>
              {type === "one_time" ? "One-Time" : "Regular"}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Title */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Task Title</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.inputText} placeholder="e.g. Water the field" value={taskTitle} onChangeText={setTaskTitle} />
        </View>
      </View>

      {/* Time Picker Input */}
      <View style={styles.formGroup}>
        <Text style={styles.label}>Task Time (AM/PM)</Text>
        <TouchableOpacity
          style={styles.inputContainer}
          activeOpacity={0.7}
          onPress={() => setShowTimePicker(true)}
        >
          <Text style={styles.inputText}>{getDisplayTime()}</Text>
          <Ionicons name="time-outline" size={20} color={theme.textMuted} />
        </TouchableOpacity>
      </View>

      {/* Time Picker (AM/PM enabled) */}
      {showTimePicker && (
        <DateTimePicker
          value={taskTime}
          mode="time"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onTimeChange}
          is24Hour={false}
        />
      )}

      {/* Dates */}
      {taskType === "one_time" ? (
        <View style={styles.formGroup}>
          <Text style={styles.label}>Due Date</Text>
          <TouchableOpacity style={styles.inputContainer} onPress={() => setShowPicker("due")}>
            <Text style={[styles.inputText, !dueDate && { color: theme.textMuted }]}>{dueDate || "Select Date"}</Text>
            <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.formGroup}>
            <Text style={styles.label}>Start Date</Text>
            <TouchableOpacity style={styles.inputContainer} onPress={() => setShowPicker("start")}>
              <Text style={[styles.inputText, !startDate && { color: theme.textMuted }]}>{startDate || "Select Date"}</Text>
              <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.label}>End Date</Text>
            <TouchableOpacity style={styles.inputContainer} onPress={() => setShowPicker("end")}>
              <Text style={[styles.inputText, !endDate && { color: theme.textMuted }]}>{endDate || "Select Date"}</Text>
              <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Date Picker */}
      {showPicker !== "none" && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onDateChange}
        />
      )}

      <Pressable style={styles.button} onPress={handleSave} disabled={isActionLoading}>
        {isActionLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Add Task</Text>}
      </Pressable>
    </View>
  );
}
