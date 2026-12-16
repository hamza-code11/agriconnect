import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useHireRequest, useHireRequests } from "@/hooks/useHireRequests";
import { createHireLabourStyles } from "./hire-labour.styles";

const SKILL_SUGGESTIONS = [
  "Harvesting", "Planting", "Irrigation", "Pesticide Spraying",
  "Tractor Driving", "Weeding", "Pruning", "Loading/Unloading",
  "Soil Preparation", "Crop Monitoring",
];

const PAYMENT_TYPES = [
  { key: "fixed", label: "Fixed" },
  { key: "per_day", label: "Per Day" },
  { key: "per_hour", label: "Per Hour" },
];

export default function EditLabourJobScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createHireLabourStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  const { job, isLoading } = useHireRequest(numericId);
  const { updateHireRequest, isUpdating } = useHireRequests();

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  // Dates
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  // Working Hours
  const [workStartTime, setWorkStartTime] = useState(new Date(new Date().setHours(8, 0, 0, 0)));
  const [workEndTime, setWorkEndTime] = useState(new Date(new Date().setHours(17, 0, 0, 0)));
  const [showWorkStartPicker, setShowWorkStartPicker] = useState(false);
  const [showWorkEndPicker, setShowWorkEndPicker] = useState(false);

  // Budget
  const [budget, setBudget] = useState("");
  const [paymentType, setPaymentType] = useState<"fixed" | "per_day" | "per_hour">("fixed");
  const [location, setLocation] = useState("");

  // 🔥 Accept Offers Toggle
  const [acceptOffers, setAcceptOffers] = useState(false);

  // Load job data
  useEffect(() => {
    if (job) {
      setTitle(job.title || "");
      setDescription(job.description || "");
      setSkills(job.skills || []);

      const parseDate = (dateStr: string | null | undefined): string => {
        if (!dateStr) return "";

        if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
          return dateStr.split(" ")[0].split("T")[0];
        }

        const monthMap: Record<string, string> = {
          jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
          jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12",
          january: "01", february: "02", march: "03", april: "04", june: "06",
          july: "07", august: "08", september: "09", october: "10",
          november: "11", december: "12",
        };

        try {
          const parts = dateStr.trim().split(/\s+/);
          if (parts.length === 3) {
            const day = parts[0].padStart(2, "0");
            const monthKey = parts[1].toLowerCase();
            const month = monthMap[monthKey];
            const year = parts[2];

            if (month && /^\d{4}$/.test(year)) {
              return `${year}-${month}-${day}`;
            }
          }

          const d = new Date(dateStr);
          if (!isNaN(d.getTime())) {
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, "0");
            const day = String(d.getDate()).padStart(2, "0");
            return `${year}-${month}-${day}`;
          }
          return "";
        } catch {
          return "";
        }
      };

      setStartDate(parseDate(job.start_date));
      setEndDate(parseDate(job.end_date));

      const parseTime = (timeStr: string | null | undefined): Date => {
        const fallback = new Date();
        fallback.setHours(8, 0, 0, 0);
        if (!timeStr) return fallback;
        try {
          const parts = timeStr.split(":");
          const hours = Number(parts[0]);
          const minutes = Number(parts[1]);
          if (isNaN(hours) || isNaN(minutes)) return fallback;
          const d = new Date();
          d.setHours(hours, minutes, 0, 0);
          return d;
        } catch {
          return fallback;
        }
      };

      setWorkStartTime(parseTime(job.work_start_time));
      setWorkEndTime(parseTime(job.work_end_time));

      setBudget(String(job.budget_amount || ""));
      setPaymentType(job.payment_type || "fixed");
      setLocation(job.location || "");
      
      // 🔥 Pre-fill accept_offers (default false)
      setAcceptOffers(job.accept_offers ?? false);
    }
  }, [job]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/my-labour-jobs" as never);
  };

  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getBackendTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const getDisplayTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const onStartDateChange = (e: DateTimePickerEvent, d?: Date) => {
    setShowStartDatePicker(Platform.OS === "ios");
    if (d) setStartDate(formatLocalDate(d));
  };

  const onEndDateChange = (e: DateTimePickerEvent, d?: Date) => {
    setShowEndDatePicker(Platform.OS === "ios");
    if (d) setEndDate(formatLocalDate(d));
  };

  const onWorkStartChange = (e: DateTimePickerEvent, t?: Date) => {
    setShowWorkStartPicker(Platform.OS === "ios");
    if (t) setWorkStartTime(t);
  };

  const onWorkEndChange = (e: DateTimePickerEvent, t?: Date) => {
    setShowWorkEndPicker(Platform.OS === "ios");
    if (t) setWorkEndTime(t);
  };

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      Alert.alert("Already Added", "This skill is already in the list.");
      return;
    }
    setSkills([...skills, trimmed]);
    setSkillInput("");
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleSave = async () => {
    if (!title.trim()) return Alert.alert("Error", "Please enter a title.");
    if (!description.trim()) return Alert.alert("Error", "Please enter a description.");
    if (skills.length === 0) return Alert.alert("Error", "Please add at least one skill.");
    if (!startDate) return Alert.alert("Error", "Please select start date.");
    if (!budget.trim() || isNaN(Number(budget))) return Alert.alert("Error", "Please enter a valid budget.");

    if (!job) return;

    try {
      await updateHireRequest({
        id: job.id,
        data: {
          title,
          description,
          skills,
          start_date: startDate,
          end_date: endDate || null,
          work_start_time: getBackendTime(workStartTime),
          work_end_time: getBackendTime(workEndTime),
          budget_amount: budget,
          payment_type: paymentType,
          accept_offers: acceptOffers,
          location: location || null,
        },
      });
      router.back();
    } catch (e) {}
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!job) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Job not found!</Text>
          <Pressable onPress={handleBack} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Job</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardScreen
        contentContainerStyle={styles.scrollContent}
        footer={
          <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
            <Pressable
              style={({ pressed }) => [styles.button, (pressed || isUpdating) && styles.buttonPressed]}
              onPress={handleSave}
              disabled={isUpdating}
            >
              {isUpdating ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Save Changes</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Title */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Title *</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Need labours for wheat harvest"
              placeholderTextColor={theme.textMuted}
              value={title}
              onChangeText={setTitle}
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Description *</Text>
          <View style={[styles.inputContainer, { height: 100, alignItems: "flex-start" }]}>
            <TextInput
              style={[styles.inputText, { textAlignVertical: "top", paddingVertical: 10 }]}
              placeholder="Describe the work..."
              placeholderTextColor={theme.textMuted}
              value={description}
              onChangeText={setDescription}
              multiline
            />
          </View>
        </View>

        {/* Skills */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Required Skills *</Text>

          {skills.length > 0 && (
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
              {skills.map((skill) => (
                <View
                  key={skill}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    backgroundColor: theme.accentUltraLight,
                    borderRadius: theme.radiusFull,
                  }}
                >
                  <Text style={{ color: theme.accentPrimary, fontFamily: theme.semiBold, fontSize: theme.fontSm }}>
                    {skill}
                  </Text>
                  <Pressable onPress={() => removeSkill(skill)} hitSlop={6}>
                    <Ionicons name="close-circle" size={18} color={theme.accentPrimary} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="Type skill..."
              placeholderTextColor={theme.textMuted}
              value={skillInput}
              onChangeText={setSkillInput}
              onSubmitEditing={() => addSkill(skillInput)}
            />
            <Pressable onPress={() => addSkill(skillInput)} hitSlop={8}>
              <Ionicons name="add-circle" size={24} color={theme.accentPrimary} />
            </Pressable>
          </View>

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).slice(0, 6).map((s) => (
              <Pressable
                key={s}
                style={{
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  backgroundColor: theme.bgSecondary,
                  borderRadius: theme.radiusFull,
                  borderWidth: 1,
                  borderColor: theme.borderColor,
                }}
                onPress={() => addSkill(s)}
              >
                <Text style={{ color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontXs }}>
                  + {s}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Work Period */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Work Period *</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowStartDatePicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>START DATE</Text>
                <Text style={[styles.inputText, !startDate && styles.inputPlaceholder]}>
                  {startDate || "Select"}
                </Text>
              </View>
              <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowEndDatePicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>END DATE</Text>
                <Text style={[styles.inputText, !endDate && styles.inputPlaceholder]}>
                  {endDate || "Optional"}
                </Text>
              </View>
              <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
          {showStartDatePicker && (
            <DateTimePicker
              value={startDate ? new Date(startDate + "T00:00:00") : new Date()}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onStartDateChange}
            />
          )}
          {showEndDatePicker && (
            <DateTimePicker
              value={endDate ? new Date(endDate + "T00:00:00") : new Date()}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onEndDateChange}
              minimumDate={startDate ? new Date(startDate + "T00:00:00") : new Date()}
            />
          )}
        </View>

        {/* Working Hours */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Working Hours (Daily) *</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowWorkStartPicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>START TIME</Text>
                <Text style={styles.inputText}>{getDisplayTime(workStartTime)}</Text>
              </View>
              <Ionicons name="time-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowWorkEndPicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>END TIME</Text>
                <Text style={styles.inputText}>{getDisplayTime(workEndTime)}</Text>
              </View>
              <Ionicons name="time-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
          {showWorkStartPicker && (
            <DateTimePicker
              value={workStartTime}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onWorkStartChange}
              is24Hour={false}
            />
          )}
          {showWorkEndPicker && (
            <DateTimePicker
              value={workEndTime}
              mode="time"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onWorkEndChange}
              is24Hour={false}
            />
          )}
        </View>

        {/* Budget & Payment */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Budget *</Text>
          <View style={styles.inputContainer}>
            <Text style={{ color: theme.textMuted, fontFamily: theme.medium, marginRight: 8 }}>PKR</Text>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. 5000"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={budget}
              onChangeText={setBudget}
            />
          </View>

          <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
            {PAYMENT_TYPES.map((pt) => (
              <Pressable
                key={pt.key}
                style={{
                  flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: "center",
                  borderColor: paymentType === pt.key ? theme.accentPrimary : theme.borderColor,
                  backgroundColor: paymentType === pt.key ? theme.accentUltraLight : theme.bgCard,
                }}
                onPress={() => setPaymentType(pt.key as any)}
              >
                <Text style={{
                  color: paymentType === pt.key ? theme.accentPrimary : theme.textSecondary,
                  fontFamily: theme.semiBold,
                  fontSize: 12,
                }}>
                  {pt.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* 🔥 Accept Offers Toggle */}
        <View style={styles.formGroup}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: theme.bgCard,
              padding: theme.spacingMd,
              borderRadius: theme.radiusMd,
              borderWidth: 1,
              borderColor: theme.borderColor,
            }}
          >
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text
                style={{
                  color: theme.textPrimary,
                  fontFamily: theme.semiBold,
                  fontSize: theme.fontMd,
                }}
              >
                Accept Offers
              </Text>
              <Text
                style={{
                  color: theme.textSecondary,
                  fontFamily: theme.regular,
                  fontSize: theme.fontXs,
                  marginTop: 2,
                }}
              >
                Allow labourers to send custom price offers
              </Text>
            </View>
            <Switch
              value={acceptOffers}
              onValueChange={setAcceptOffers}
              trackColor={{ false: theme.borderColor, true: theme.accentPrimary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Location */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Location (Optional)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location-outline" size={20} color={theme.textMuted} />
            <TextInput
              style={[styles.inputText, { marginLeft: 8 }]}
              placeholder="e.g. Chak 45, Punjab"
              placeholderTextColor={theme.textMuted}
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </View>
      </KeyboardScreen>
    </SafeAreaView>
  );
}
