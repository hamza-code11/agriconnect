import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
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
import { createAddMachineryStyles } from "./add-machinery.styles";

export default function AddMachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAddMachineryStyles(theme), [theme]);
  const insets = useSafeAreaInsets();
  
  const { addMachinery, isAdding } = useMachineries();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [imageFile, setImageFile] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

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

    try {
      await addMachinery({
        name: name,
        price_per_day: price,
        location: location,
        image: imageFile,
      });
      router.back();
    } catch (e) {
      // Error handled in hook
    }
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

      <KeyboardScreen
        contentContainerStyle={styles.scrollContent}
        footer={
          <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
            <Pressable
              style={({ pressed }) => [styles.button, (pressed || isAdding) && styles.buttonPressed]}
              onPress={handleSave}
              disabled={isAdding}
            >
              {isAdding ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Add Machinery</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Image Upload Section */}
        <View style={styles.imageSection}>
          <Pressable style={styles.imageContainer} onPress={handlePickImage}>
            {imagePreview ? (
              <AppImage
                src={imagePreview}
                style={{ width: "100%", height: "100%", borderRadius: theme.radiusLg }}
                fallbackText=""
              />
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Ionicons name="camera-outline" size={40} color={theme.textMuted} />
                <Text style={styles.uploadText}>Upload Machinery Photo</Text>
              </View>
            )}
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
      </KeyboardScreen>
    </SafeAreaView>
  );
}
