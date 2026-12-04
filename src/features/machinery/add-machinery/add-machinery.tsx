import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createAddMachineryStyles } from "./add-machinery.styles";

export default function AddMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAddMachineryStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)/machinery" as never);
  };

  const handleSave = () => {
    if (!name || !price || !location) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }
    // TODO: API Call to add machinery
    Alert.alert("Success", "Machinery added successfully!");
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Add Machinery</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Image Upload Section */}
        <View style={styles.imageSection}>
          <Pressable style={styles.imageContainer}>
            <View style={styles.uploadPlaceholder}>
              <Ionicons name="camera-outline" size={40} color={theme.textMuted} />
              <Text style={styles.uploadText}>Upload Machinery Photo</Text>
            </View>
          </Pressable>
        </View>

        {/* Form Fields */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Machine Name</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="construct-outline" size={20} color={theme.textMuted} style={{ marginRight: 8 }} />
            <TextInput
              style={styles.inputText}
              value={name}
              onChangeText={setName}
              placeholder="e.g. John Deere Tractor"
              placeholderTextColor={theme.textMuted}
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Price Per Day (PKR)</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="cash-outline" size={20} color={theme.textMuted} style={{ marginRight: 8 }} />
            <TextInput
              style={styles.inputText}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              placeholder="e.g. 5000"
              placeholderTextColor={theme.textMuted}
            />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Location</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="location-outline" size={20} color={theme.textMuted} style={{ marginRight: 8 }} />
            <TextInput
              style={styles.inputText}
              value={location}
              onChangeText={setLocation}
              placeholder="e.g. Chak 45, Punjab"
              placeholderTextColor={theme.textMuted}
            />
          </View>
        </View>

      </ScrollView>

      {/* Footer Save Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Add Machinery</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
