import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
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
import { useHireRequests } from "@/hooks/useHireRequests";
import { createHireLabourStyles } from "./hire-labour.styles";

const SKILL_SUGGESTIONS = [
  "Harvesting",
  "Planting",
  "Irrigation",
  "Pesticide Spraying",
  "Tractor Driving",
  "Weeding",
  "Pruning",
  "Loading/Unloading",
  "Soil Preparation",
  "Crop Monitoring",
];

const PAYMENT_TYPES = [
  { key: "fixed", label: "Fixed" },
  { key: "per_day", label: "Per Day" },
  { key: "per_hour", label: "Per Hour" },
];

export default function HireLabourScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createHireLabourStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const { addHireRequest, isAdding } = useHireRequests();

  // Form States
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  // Date Range
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  // Daily Working Hours
  const [workStartTime, setWorkStartTime] = useState(
    new Date(new Date().setHours(8, 0, 0, 0))
  );
  const [workEndTime, setWorkEndTime] = useState(
    new Date(new Date().setHours(17, 0, 0, 0))
  );
  const [showWorkStartPicker, setShowWorkStartPicker] = useState(false);
  const [showWorkEndPicker, setShowWorkEndPicker] = useState(false);

  const [budget, setBudget] = useState("");
  const [paymentType, setPaymentType] = useState<"fixed" | "per_day" | "per_hour">("fixed");
  const [location, setLocation] = useState("");

  // 🔥 Accept Offers Toggle (default OFF)
  const [acceptOffers, setAcceptOffers] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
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
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const onStartDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowStartDatePicker(Platform.OS === "ios");
    if (selectedDate) setStartDate(formatLocalDate(selectedDate));
  };

  const onEndDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowEndDatePicker(Platform.OS === "ios");
    if (selectedDate) setEndDate(formatLocalDate(selectedDate));
  };

  const onWorkStartChange = (event: DateTimePickerEvent, selectedTime?: Date) => {
    setShowWorkStartPicker(Platform.OS === "ios");
    if (selectedTime) setWorkStartTime(selectedTime);
  };

  const onWorkEndChange = (event: DateTimePickerEvent, selectedTime?: Date) => {
    setShowWorkEndPicker(Platform.OS === "ios");
    if (selectedTime) setWorkEndTime(selectedTime);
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

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handlePostRequest = async () => {
    if (!title.trim()) return Alert.alert("Error", "Please enter a title.");
    if (!description.trim()) return Alert.alert("Error", "Please enter a description.");
    if (skills.length === 0) return Alert.alert("Error", "Please add at least one skill.");
    if (!startDate) return Alert.alert("Error", "Please select start date.");
    if (!budget.trim() || isNaN(Number(budget))) {
      return Alert.alert("Error", "Please enter a valid budget.");
    }

    try {
      await addHireRequest({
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
      });
      router.back();
    } catch (e) {}
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Hire Labour</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardScreen
        contentContainerStyle={styles.scrollContent}
        footer={
          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom, theme.spacingMd) },
            ]}
          >
            <Pressable
              style={({ pressed }) => [
                styles.button,
                (pressed || isAdding) && styles.buttonPressed,
              ]}
              onPress={handlePostRequest}
              disabled={isAdding}
            >
              {isAdding ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Post Request</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Top Illustration Area */}
        <View style={styles.topArea}>
          <View
            style={{
              width: 120,
              height: 120,
              backgroundColor: theme.accentUltraLight,
              borderRadius: 60,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: theme.spacingMd,
            }}
          >
            <Ionicons name="people" size={60} color={theme.accentPrimary} />
          </View>

          <Text style={styles.title}>Create Labour Request</Text>
          <Text style={styles.subtitle}>
            Post your work details and receive offers from labourers.
          </Text>
        </View>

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
          <View
            style={[
              styles.inputContainer,
              { height: 100, alignItems: "flex-start" },
            ]}
          >
            <TextInput
              style={[
                styles.inputText,
                { textAlignVertical: "top", paddingVertical: 10 },
              ]}
              placeholder="Describe the work in detail..."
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
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 8,
              }}
            >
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
                  <Text
                    style={{
                      color: theme.accentPrimary,
                      fontFamily: theme.semiBold,
                      fontSize: theme.fontSm,
                    }}
                  >
                    {skill}
                  </Text>
                  <Pressable onPress={() => removeSkill(skill)} hitSlop={6}>
                    <Ionicons
                      name="close-circle"
                      size={18}
                      color={theme.accentPrimary}
                    />
                  </Pressable>
                </View>
              ))}
            </View>
          )}

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="Type a skill and press +"
              placeholderTextColor={theme.textMuted}
              value={skillInput}
              onChangeText={setSkillInput}
              onSubmitEditing={() => addSkill(skillInput)}
            />
            <Pressable onPress={() => addSkill(skillInput)} hitSlop={8}>
              <Ionicons
                name="add-circle"
                size={24}
                color={theme.accentPrimary}
              />
            </Pressable>
          </View>

          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 6,
              marginTop: 8,
            }}
          >
            {SKILL_SUGGESTIONS.filter((s) => !skills.includes(s))
              .slice(0, 6)
              .map((s) => (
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
                  <Text
                    style={{
                      color: theme.textSecondary,
                      fontFamily: theme.medium,
                      fontSize: theme.fontXs,
                    }}
                  >
                    + {s}
                  </Text>
                </Pressable>
              ))}
          </View>
        </View>

        {/* Work Period (Date Range) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Work Period *</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowStartDatePicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: theme.textMuted,
                    fontFamily: theme.medium,
                  }}
                >
                  START DATE
                </Text>
                <Text
                  style={[
                    styles.inputText,
                    !startDate && styles.inputPlaceholder,
                  ]}
                >
                  {startDate || "Select"}
                </Text>
              </View>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={theme.textMuted}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowEndDatePicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: theme.textMuted,
                    fontFamily: theme.medium,
                  }}
                >
                  END DATE
                </Text>
                <Text
                  style={[
                    styles.inputText,
                    !endDate && styles.inputPlaceholder,
                  ]}
                >
                  {endDate || "Optional"}
                </Text>
              </View>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={theme.textMuted}
              />
            </TouchableOpacity>
          </View>
          {showStartDatePicker && (
            <DateTimePicker
              value={startDate ? new Date(startDate) : new Date()}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onStartDateChange}
              minimumDate={new Date()}
            />
          )}
          {showEndDatePicker && (
            <DateTimePicker
              value={endDate ? new Date(endDate) : new Date()}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onEndDateChange}
              minimumDate={startDate ? new Date(startDate) : new Date()}
            />
          )}
        </View>

        {/* Daily Working Hours */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Working Hours (Daily) *</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowWorkStartPicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: theme.textMuted,
                    fontFamily: theme.medium,
                  }}
                >
                  START TIME
                </Text>
                <Text style={styles.inputText}>
                  {getDisplayTime(workStartTime)}
                </Text>
              </View>
              <Ionicons
                name="time-outline"
                size={20}
                color={theme.textMuted}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.inputContainer, { flex: 1 }]}
              onPress={() => setShowWorkEndPicker(true)}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: theme.textMuted,
                    fontFamily: theme.medium,
                  }}
                >
                  END TIME
                </Text>
                <Text style={styles.inputText}>
                  {getDisplayTime(workEndTime)}
                </Text>
              </View>
              <Ionicons
                name="time-outline"
                size={20}
                color={theme.textMuted}
              />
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

        {/* Budget & Payment Type */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Budget *</Text>
          <View style={styles.inputContainer}>
            <Text
              style={{
                color: theme.textMuted,
                fontFamily: theme.medium,
                marginRight: 8,
              }}
            >
              PKR
            </Text>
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
                  flex: 1,
                  padding: 10,
                  borderRadius: 8,
                  borderWidth: 1,
                  alignItems: "center",
                  borderColor:
                    paymentType === pt.key
                      ? theme.accentPrimary
                      : theme.borderColor,
                  backgroundColor:
                    paymentType === pt.key
                      ? theme.accentUltraLight
                      : theme.bgCard,
                }}
                onPress={() => setPaymentType(pt.key as any)}
              >
                <Text
                  style={{
                    color:
                      paymentType === pt.key
                        ? theme.accentPrimary
                        : theme.textSecondary,
                    fontFamily: theme.semiBold,
                    fontSize: 12,
                  }}
                >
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
            <Ionicons
              name="location-outline"
              size={20}
              color={theme.textMuted}
            />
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
