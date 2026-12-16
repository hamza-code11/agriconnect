import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useLabourProfile, useSaveLabourProfile } from "@/hooks/useLabourProfile";
import { createSetAvailabilityStyles } from "./set-availability.styles";

const SKILL_SUGGESTIONS = [
  "Harvesting", "Planting", "Irrigation", "Pesticide Spraying",
  "Tractor Driving", "Weeding", "Pruning", "Loading/Unloading",
  "Soil Preparation", "Crop Monitoring",
];

export default function JobProfileScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createSetAvailabilityStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const { profile, isLoading } = useLabourProfile();
  const saveProfile = useSaveLabourProfile();
  const isSaving = saveProfile.isPending;

  // Form States
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [about, setAbout] = useState("");
  const [location, setLocation] = useState("");

  // Time States (Date objects for picker)
  const [workStartTime, setWorkStartTime] = useState(new Date(new Date().setHours(8, 0, 0, 0)));
  const [workEndTime, setWorkEndTime] = useState(new Date(new Date().setHours(17, 0, 0, 0)));
  const [hasStartTime, setHasStartTime] = useState(false);
  const [hasEndTime, setHasEndTime] = useState(false);
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);

  const [priceAmount, setPriceAmount] = useState("");
  const [priceType, setPriceType] = useState<"per_day" | "per_hour">("per_day");

  // Pre-fill from profile
  useEffect(() => {
    if (profile) {
      setSkills(profile.skills || []);
      setAbout(profile.about || "");
      setLocation(profile.location || "");

      if (profile.work_start_time) {
        const [h, m] = profile.work_start_time.split(":").map(Number);
        const d = new Date();
        d.setHours(h, m, 0, 0);
        setWorkStartTime(d);
        setHasStartTime(true);
      }
      if (profile.work_end_time) {
        const [h, m] = profile.work_end_time.split(":").map(Number);
        const d = new Date();
        d.setHours(h, m, 0, 0);
        setWorkEndTime(d);
        setHasEndTime(true);
      }

      setPriceAmount(profile.price_amount ? String(profile.price_amount) : "");
      setPriceType(profile.price_type || "per_day");
    }
  }, [profile]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)/jobs" as never);
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      Alert.alert("Already Added", "This skill is already in the list.");
      return;
    }
    setSkills([...skills, trimmed]);
    setSkillInput("");
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  // 🔥 Time helpers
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

  const onStartTimeChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowStartPicker(Platform.OS === "ios");
    if (selected) {
      setWorkStartTime(selected);
      setHasStartTime(true);
    }
  };

  const onEndTimeChange = (event: DateTimePickerEvent, selected?: Date) => {
    setShowEndPicker(Platform.OS === "ios");
    if (selected) {
      setWorkEndTime(selected);
      setHasEndTime(true);
    }
  };

  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({
        skills,
        about: about.trim() || null,
        location: location.trim() || null,
        work_start_time: hasStartTime ? getBackendTime(workStartTime) : null,
        work_end_time: hasEndTime ? getBackendTime(workEndTime) : null,
        price_amount: priceAmount.trim() || null,
        price_type: priceAmount.trim() ? priceType : null,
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

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Job Profile</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardScreen
        contentContainerStyle={styles.scrollContent}
        footer={
          <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
            <Pressable
              style={({ pressed }) => [styles.button, (pressed || isSaving) && styles.buttonPressed]}
              onPress={handleSave}
              disabled={isSaving}
            >
              {isSaving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Save Profile</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Illustration */}
        <View style={styles.topArea}>
          <View style={{
            width: 120, height: 120,
            backgroundColor: theme.accentUltraLight,
            borderRadius: 60,
            alignItems: "center", justifyContent: "center",
            marginBottom: theme.spacingMd
          }}>
            <Ionicons name="person" size={60} color={theme.accentPrimary} />
          </View>
          <Text style={styles.title}>Your Job Profile</Text>
          <Text style={styles.subtitle}>
            All fields are optional. Add details so farmers can know you better.
          </Text>
        </View>

        {/* Skills */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Skills</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Harvesting, Driving"
              placeholderTextColor={theme.textMuted}
              value={skillInput}
              onChangeText={setSkillInput}
              onSubmitEditing={handleAddSkill}
            />
            <Pressable style={styles.addSkillBtn} onPress={handleAddSkill}>
              <Text style={styles.addSkillBtnText}>Add</Text>
            </Pressable>
          </View>
        </View>

        {skills.length > 0 && (
          <View style={styles.skillsContainer}>
            {skills.map((skill, index) => (
              <View key={index} style={styles.skillChip}>
                <Text style={styles.skillText}>{skill}</Text>
                <Pressable onPress={() => handleRemoveSkill(skill)} style={{ marginLeft: 6 }}>
                  <Ionicons name="close-circle" size={16} color={theme.accentPrimary} />
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* Suggestions */}
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
          {SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).slice(0, 6).map((s) => (
            <Pressable
              key={s}
              style={{
                paddingHorizontal: 10, paddingVertical: 5,
                backgroundColor: theme.bgSecondary,
                borderRadius: theme.radiusFull,
                borderWidth: 1, borderColor: theme.borderColor,
              }}
              onPress={() => setSkills([...skills, s])}
            >
              <Text style={{ color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontXs }}>
                + {s}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* About */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>About / Experience</Text>
          <View style={[styles.inputContainer, { height: 100, alignItems: "flex-start" }]}>
            <TextInput
              style={[styles.inputText, { textAlignVertical: "top", paddingVertical: 10 }]}
              placeholder="e.g. 5 years experience in harvesting and tractor driving..."
              placeholderTextColor={theme.textMuted}
              value={about}
              onChangeText={setAbout}
              multiline
            />
          </View>
        </View>

        {/* Location */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Location</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location-outline" size={20} color={theme.textMuted} />
            <TextInput
              style={[styles.inputText, { marginLeft: 8 }]}
              placeholder="e.g. Multan, Punjab"
              placeholderTextColor={theme.textMuted}
              value={location}
              onChangeText={setLocation}
            />
          </View>
        </View>

        {/* 🔥 Working Hours with Time Picker */}
        <View style={{ flexDirection: "row", gap: theme.spacingMd }}>
          <View style={[styles.formGroup, { flex: 1 }]}>
            <Text style={styles.label}>Start Time</Text>
            <TouchableOpacity
              style={styles.inputContainer}
              activeOpacity={0.7}
              onPress={() => setShowStartPicker(true)}
            >
              <Text
                style={[
                  styles.inputText,
                  !hasStartTime && { color: theme.textMuted },
                ]}
              >
                {hasStartTime ? getDisplayTime(workStartTime) : "Select time"}
              </Text>
              <Ionicons name="time-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={[styles.formGroup, { flex: 1 }]}>
            <Text style={styles.label}>End Time</Text>
            <TouchableOpacity
              style={styles.inputContainer}
              activeOpacity={0.7}
              onPress={() => setShowEndPicker(true)}
            >
              <Text
                style={[
                  styles.inputText,
                  !hasEndTime && { color: theme.textMuted },
                ]}
              >
                {hasEndTime ? getDisplayTime(workEndTime) : "Select time"}
              </Text>
              <Ionicons name="time-outline" size={20} color={theme.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Time Pickers */}
        {showStartPicker && (
          <DateTimePicker
            value={workStartTime}
            mode="time"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onStartTimeChange}
            is24Hour={false}
          />
        )}
        {showEndPicker && (
          <DateTimePicker
            value={workEndTime}
            mode="time"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onEndTimeChange}
            is24Hour={false}
          />
        )}

        {/* Pricing */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Expected Rate</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. 1500"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={priceAmount}
              onChangeText={setPriceAmount}
            />
            <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>PKR</Text>
          </View>
        </View>

        {/* Price Type Toggle */}
        <View style={{ flexDirection: "row", gap: 8 }}>
          {[
            { key: "per_day", label: "Per Day" },
            { key: "per_hour", label: "Per Hour" },
          ].map((pt) => (
            <Pressable
              key={pt.key}
              style={{
                flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: "center",
                borderColor: priceType === pt.key ? theme.accentPrimary : theme.borderColor,
                backgroundColor: priceType === pt.key ? theme.accentUltraLight : theme.bgCard,
              }}
              onPress={() => setPriceType(pt.key as any)}
            >
              <Text style={{
                color: priceType === pt.key ? theme.accentPrimary : theme.textSecondary,
                fontFamily: theme.semiBold,
                fontSize: 12,
              }}>
                {pt.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </KeyboardScreen>
    </SafeAreaView>
  );
}
