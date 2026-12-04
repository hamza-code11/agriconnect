import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createSetAvailabilityStyles } from "./set-availability.styles";

export default function SetAvailabilityScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createSetAvailabilityStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  // Form States
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [perDayPrice, setPerDayPrice] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)/jobs" as never);
  };

  const handleAddSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills([...skills, trimmedSkill]);
      setSkillInput(""); 
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSave = () => {
    if (!startTime || !endTime || !perDayPrice) {
      alert("Please fill all required fields including Price");
      return;
    }
    console.log({ skills, startTime, endTime, perDayPrice });
    alert("Availability Updated Successfully!");
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Set Availability</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Top Illustration Area */}
          <View style={styles.topArea}>
            <View style={{
                width: 120, height: 120,
                backgroundColor: theme.accentUltraLight,
                borderRadius: 60,
                alignItems: "center", justifyContent: "center",
                marginBottom: theme.spacingMd
            }}>
                <Ionicons name="time" size={60} color={theme.accentPrimary} />
            </View>

            <Text style={styles.title}>Set Your Availability</Text>
            <Text style={styles.subtitle}>
                Add your skills, working hours, and expected daily rate so farmers can book you easily.
            </Text>
          </View>

          {/* Skills Input & Add Button */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Add Skills</Text>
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

          {/* Display Added Skills */}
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

          {/* Timing Section (Row) */}
          <View style={{ flexDirection: "row", gap: theme.spacingMd }}>
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.label}>Start Time</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  placeholder="08:00 AM"
                  placeholderTextColor={theme.textMuted}
                  value={startTime}
                  onChangeText={setStartTime}
                />
              </View>
            </View>

            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.label}>End Time</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  placeholder="05:00 PM"
                  placeholderTextColor={theme.textMuted}
                  value={endTime}
                  onChangeText={setEndTime}
                />
              </View>
            </View>
          </View>

          {/* Pricing Section */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Per Day Price</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputText}
                placeholder="e.g. 1,500"
                placeholderTextColor={theme.textMuted}
                keyboardType="numeric"
                value={perDayPrice}
                onChangeText={setPerDayPrice}
              />
              <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>
                PKR
              </Text>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Sticky Footer Button */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, theme.spacingMd) },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Save & Update</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
