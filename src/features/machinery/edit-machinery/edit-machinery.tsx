import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createEditMachineryStyles } from "./edit-machinery.styles";

export default function EditMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createEditMachineryStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  // Mock Data (Baad me API se fetch karna)
  const [name, setName] = useState("John Deere Tractor");
  const [price, setPrice] = useState("5000");
  const [location, setLocation] = useState("Chak 45, Punjab");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)/machinery" as never);
  };

  const handleSave = () => {
    if (!name || !price || !location) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }
    // TODO: API Call to update machinery
    Alert.alert("Success", "Machinery updated successfully!");
    router.back();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Machinery</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Image Section */}
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c1c?q=80&w=400&auto=format&fit=crop" }}
              style={styles.machineImage}
            />
            <Pressable style={styles.editImageBtn}>
              <Ionicons name="camera" size={16} color="#FFF" />
              <Text style={styles.editImageText}>Change Photo</Text>
            </Pressable>
          </View>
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
              placeholder="Enter machine name"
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
          <Text style={styles.buttonText}>Save Changes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}