import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createAddCropStyles } from "./add-crop.styles";

export default function AddCropScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAddCropStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  // Form States
  const [farmName, setFarmName] = useState("");
  const [cropType, setCropType] = useState("");
  const [sowingDate, setSowingDate] = useState("");
  const [harvestDate, setHarvestDate] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/crops" as never);
  };

  const handleSave = () => {
    // Yahan aap API call ya validation logic add kar sakte hain
    console.log({ farmName, cropType, sowingDate, harvestDate });
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Add New Crop</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Photo Upload Box */}
        <TouchableOpacity style={styles.uploadBox} activeOpacity={0.7}>
          <View style={styles.uploadIconContainer}>
            <Ionicons name="camera" size={32} color={theme.accentPrimary} />
          </View>
          <Text style={styles.uploadText}>Upload Crop Photo</Text>
          <Text style={styles.uploadSubText}>(Optional)</Text>
        </TouchableOpacity>

        {/* Farm Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Farm / Field Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Main Farm"
              placeholderTextColor={theme.textMuted}
              value={farmName}
              onChangeText={setFarmName}
            />
          </View>
        </View>

        {/* Crop Type (Ab simple Input hai) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Crop Type</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Wheat"
              placeholderTextColor={theme.textMuted}
              value={cropType}
              onChangeText={setCropType}
            />
          </View>
        </View>

        {/* Sowing Date */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Sowing Date</Text>
          <TouchableOpacity style={styles.inputContainer} activeOpacity={0.7}>
            <Text
              style={[
                styles.inputText,
                !sowingDate && styles.inputPlaceholder,
              ]}
            >
              {sowingDate || "Select date"}
            </Text>
            <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Expected Harvest Date */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Expected Harvest Date</Text>
          <TouchableOpacity style={styles.inputContainer} activeOpacity={0.7}>
            <Text
              style={[
                styles.inputText,
                !harvestDate && styles.inputPlaceholder,
              ]}
            >
              {harvestDate || "Select date"}
            </Text>
            <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        </View>
      </ScrollView>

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
          <Text style={styles.buttonText}>Save Crop</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}