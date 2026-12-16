import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useCropNames } from "@/hooks/useCropNames";
import { useFarmerCrops } from "@/hooks/useFarmerCrops";
import { createAddCropStyles } from "./add-crop.styles";

export default function AddCropScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAddCropStyles(theme), [theme]);
  const insets = useSafeAreaInsets();
  
  const { addCrop, isAdding } = useFarmerCrops();
  const { cropNames, isLoading: isLoadingCrops } = useCropNames();

  const [name, setName] = useState("");
  const [cropTypeInput, setCropTypeInput] = useState("");
  const [selectedCrop, setSelectedCrop] = useState<{id: number, name: string} | null>(null);
  
  const [sowingDate, setSowingDate] = useState("");
  const [harvestDate, setHarvestDate] = useState("");
  
  // Date Picker States
  const [showSowingPicker, setShowSowingPicker] = useState(false);
  const [showHarvestPicker, setShowHarvestPicker] = useState(false);

  const [imageFile, setImageFile] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/crops" as never);
  };

  const handlePickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You need to grant gallery permission to upload a photo.");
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

  const handleCropTypeChange = (text: string) => {
    setCropTypeInput(text);
    setSelectedCrop(null);
    setShowSuggestions(text.trim().length > 0);
  };

  const handleSelectCrop = (crop: {id: number, name: string}) => {
    setSelectedCrop(crop);
    setCropTypeInput(crop.name);
    setShowSuggestions(false);
  };

  // Date OnChange Handlers
  const onSowingDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowSowingPicker(Platform.OS === "ios"); // iOS par picker khula rakhein
    if (selectedDate) {
      // Format: YYYY-MM-DD
      const formatted = selectedDate.toISOString().split('T')[0];
      setSowingDate(formatted);
    }
  };

  const onHarvestDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowHarvestPicker(Platform.OS === "ios");
    if (selectedDate) {
      const formatted = selectedDate.toISOString().split('T')[0];
      setHarvestDate(formatted);
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !cropTypeInput.trim() || !sowingDate.trim()) {
      Alert.alert("Error", "Name, Crop Type, and Sowing Date are required.");
      return;
    }

    const matchedCrop = cropNames.find(
      c => c.name.toLowerCase() === cropTypeInput.trim().toLowerCase()
    );

    if (!matchedCrop) {
      Alert.alert("Invalid Crop", `"${cropTypeInput}" is not a registered crop. Please select from the list.`);
      return;
    }

    try {
      await addCrop({
        name: name, 
        crop_type: matchedCrop.name, 
        sowing_date: sowingDate,
        expected_harvest_date: harvestDate || null,
        image: imageFile,
      });

      Alert.alert("Success", "Crop added successfully!");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to add crop.");
    }
  };

  const filteredCrops = cropTypeInput.trim()
    ? cropNames.filter(c => 
        c.name.toLowerCase().includes(cropTypeInput.toLowerCase())
      )
    : [];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="chevron-back" size={24} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Add New Crop</Text>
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
              {isAdding ? <ActivityIndicator color={theme.textOnImage} /> : <Text style={styles.buttonText}>Save Crop</Text>}
            </Pressable>
          </View>
        }
      >
        {/* Photo Upload Box */}
        <TouchableOpacity 
          style={styles.uploadBox} 
          activeOpacity={0.7} 
          onPress={handlePickImage}
        >
          {imagePreview ? (
            <AppImage
              src={imagePreview}
              style={{ width: "100%", height: "100%", borderRadius: theme.radiusLg }}
              fallbackText=""
            />
          ) : (
            <>
              <View style={styles.uploadIconContainer}>
                <Ionicons name="camera" size={32} color={theme.accentPrimary} />
              </View>
              <Text style={styles.uploadText}>Upload Crop Photo</Text>
              <Text style={styles.uploadSubText}>(Optional)</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Main Farm, Field A"
              placeholderTextColor={theme.textMuted}
              value={name}
              onChangeText={setName}
            />
          </View>
        </View>

        {/* Crop Type */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Crop Type</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="Type crop name (e.g. Wheat)"
              placeholderTextColor={theme.textMuted}
              value={cropTypeInput}
              onChangeText={handleCropTypeChange}
              onFocus={() => setShowSuggestions(cropTypeInput.trim().length > 0)}
            />
            {isLoadingCrops && <ActivityIndicator size="small" color={theme.accentPrimary} />}
          </View>

          {showSuggestions && filteredCrops.length > 0 && (
            <View style={{ 
              marginTop: 4,
              backgroundColor: theme.bgCard,
              borderWidth: 1,
              borderColor: theme.borderColor,
              borderRadius: theme.radiusMd,
              maxHeight: 200,
              zIndex: 10,
            }}>
              <FlatList
                data={filteredCrops}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => (
                  <Pressable
                    style={{
                      paddingVertical: 12,
                      paddingHorizontal: 16,
                      borderBottomWidth: 1,
                      borderBottomColor: theme.borderLight,
                    }}
                    onPress={() => handleSelectCrop(item)}
                  >
                    <Text style={{ fontSize: 15, fontFamily: theme.regular, color: theme.textPrimary }}>
                      {item.name}
                    </Text>
                  </Pressable>
                )}
              />
            </View>
          )}
        </View>

        {/* Sowing Date Picker */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Sowing Date</Text>
          <TouchableOpacity 
            style={styles.inputContainer} 
            activeOpacity={0.7}
            onPress={() => setShowSowingPicker(true)}
          >
            <Text style={[styles.inputText, !sowingDate && { color: theme.textMuted }]}>
              {sowingDate || "Select Sowing Date"}
            </Text>
            <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        </View>

        {showSowingPicker && (
          <DateTimePicker
            value={sowingDate ? new Date(sowingDate) : new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onSowingDateChange}
          />
        )}

        {/* Expected Harvest Date Picker */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Expected Harvest Date (Optional)</Text>
          <TouchableOpacity 
            style={styles.inputContainer} 
            activeOpacity={0.7}
            onPress={() => setShowHarvestPicker(true)}
          >
            <Text style={[styles.inputText, !harvestDate && { color: theme.textMuted }]}>
              {harvestDate || "Select Harvest Date"}
            </Text>
            <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
          </TouchableOpacity>
        </View>

        {showHarvestPicker && (
          <DateTimePicker
            value={harvestDate ? new Date(harvestDate) : new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={onHarvestDateChange}
            minimumDate={sowingDate ? new Date(sowingDate) : new Date()} // Harvest date sowing se pehle na ho
          />
        )}

      </KeyboardScreen>
    </SafeAreaView>
  );
}
