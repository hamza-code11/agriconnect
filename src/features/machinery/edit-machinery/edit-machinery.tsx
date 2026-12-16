import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMachineries } from "@/hooks/useMachineries";
import { createEditMachineryStyles } from "./edit-machinery.styles";

export default function EditMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createEditMachineryStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  // Fetch machinery list (to find specific one) and update function
  const { machineries, updateMachinery, isUpdating, isLoading } = useMachineries();

  const machine = machineries.find((m: any) => m.id === numericId);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");

  // Image states
  const [imageFile, setImageFile] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Load machine data into form when data is available
  useEffect(() => {
    if (machine) {
      setName(machine.name || "");
      setPrice(String(machine.price_per_day || ""));
      setLocation(machine.location || "");
      setImagePreview(null);
    }
  }, [machine]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(machinery)/(tabs)/machinery" as never);
  };

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You need to grant gallery permission.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled) {
      const selectedImage = result.assets[0];
      if (selectedImage.fileSize && selectedImage.fileSize > 2 * 1024 * 1024) {
        Alert.alert("Error", "Image size must be less than 2MB.");
        return;
      }
      setImageFile(selectedImage);
      setImagePreview(selectedImage.uri);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !price.trim() || !location.trim()) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }

    if (!machine) return;

    try {
      await updateMachinery({
        id: machine.id,
        data: {
          name,
          price_per_day: price,
          location,
          image: imageFile,
        },
      });
      router.back();
    } catch (e) {
      // Error handled in hook
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!machine) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Machinery not found!</Text>
          <Pressable onPress={handleBack} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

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
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Save Changes</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Image Section */}
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <AppImage
              src={imagePreview || machine.image}
              style={styles.machineImage}
              fallbackText={machine.name.charAt(0)}
            />
            <Pressable style={styles.editImageBtn} onPress={handlePickImage}>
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

      </KeyboardScreen>
    </SafeAreaView>
  );
}
