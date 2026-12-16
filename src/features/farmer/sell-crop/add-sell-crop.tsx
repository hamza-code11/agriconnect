import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useCropNames } from "@/hooks/useCropNames";
import { useSellCrops } from "@/hooks/useSellCrops";
import { createAddSellCropStyles } from "./add-sell-crop.styles";

export default function AddSellCropScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAddSellCropStyles(theme), [theme]);
  const insets = useSafeAreaInsets();

  const { addCrop, isAdding } = useSellCrops();
  const { cropNames, isLoading: isLoadingCrops } = useCropNames();

  // Form States
  const [cropName, setCropName] = useState("");
  const [cropTypeInput, setCropTypeInput] = useState("");
  const [selectedCrop, setSelectedCrop] = useState<{ id: number; name: string } | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [quantity, setQuantity] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [negotiable, setNegotiable] = useState(false);

  const [imageFile, setImageFile] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You need to allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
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

  const handleSelectCrop = (crop: { id: number; name: string }) => {
    setSelectedCrop(crop);
    setCropTypeInput(crop.name);
    setShowSuggestions(false);
  };

  const handlePost = async () => {
    if (!cropName.trim() || !cropTypeInput.trim() || !quantity.trim() || !expectedPrice.trim()) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }

    // 🔥 Crop validation — registered hona chahiye
    const matchedCrop = cropNames.find(
      (c) => c.name.toLowerCase() === cropTypeInput.trim().toLowerCase()
    );

    if (!matchedCrop) {
      Alert.alert(
        "Invalid Crop",
        `"${cropTypeInput}" is not a registered crop. Please select from the list.`
      );
      return;
    }

    try {
      await addCrop({
        crop_name: cropName,
        crop_type: matchedCrop.name,
        quantity: quantity,
        expected_price: expectedPrice,
        negotiable: negotiable,
        image: imageFile,
      });
      router.back();
    } catch (e) {}
  };

  const filteredCrops = cropTypeInput.trim()
    ? cropNames.filter((c) =>
        c.name.toLowerCase().includes(cropTypeInput.toLowerCase())
      )
    : [];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Sell Crop</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardScreen
        contentContainerStyle={styles.scrollContent}
        footer={
          <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                (pressed || isAdding) && styles.buttonPressed,
              ]}
              onPress={handlePost}
              disabled={isAdding}
            >
              {isAdding ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>List Crop</Text>
              )}
            </Pressable>
          </View>
        }
      >
        {/* Image Upload Box */}
        <View style={styles.topArea}>
          <Pressable onPress={pickImage} style={styles.imageUploadBox}>
            {imagePreview ? (
              <>
                <AppImage
                  src={imagePreview}
                  style={styles.uploadedImage}
                  fallbackText=""
                />
                <View style={styles.editIconOverlay}>
                  <Ionicons name="camera" size={20} color="#FFF" />
                </View>
              </>
            ) : (
              <View style={styles.placeholderContent}>
                <View style={styles.uploadIconCircle}>
                  <Ionicons name="camera-outline" size={32} color={theme.accentPrimary} />
                </View>
                <Text style={styles.uploadText}>Tap to upload crop image</Text>
              </View>
            )}
          </Pressable>

          <Text style={styles.title}>List Your Crop</Text>
          <Text style={styles.subtitle}>
            Post your crop details to get offers from buyers.
          </Text>
        </View>

        {/* Crop Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Crop Name</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. Wheat, Rice"
              placeholderTextColor={theme.textMuted}
              value={cropName}
              onChangeText={setCropName}
            />
          </View>
        </View>

        {/* 🔥 Crop Type (Autocomplete) */}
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
            {isLoadingCrops && (
              <ActivityIndicator size="small" color={theme.accentPrimary} />
            )}
          </View>

          {showSuggestions && filteredCrops.length > 0 && (
            <View
              style={{
                marginTop: 4,
                backgroundColor: theme.bgCard,
                borderWidth: 1,
                borderColor: theme.borderColor,
                borderRadius: theme.radiusMd,
                maxHeight: 200,
                zIndex: 10,
              }}
            >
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
                    <Text
                      style={{
                        fontSize: 15,
                        fontFamily: theme.regular,
                        color: theme.textPrimary,
                      }}
                    >
                      {item.name}
                    </Text>
                  </Pressable>
                )}
              />
            </View>
          )}
        </View>

        {/* Quantity */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. 50 Maund"
              placeholderTextColor={theme.textMuted}
              value={quantity}
              onChangeText={setQuantity}
            />
          </View>
        </View>

        {/* Expected Price */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Expected Price / Maund</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputText}
              placeholder="e.g. 3,500"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={expectedPrice}
              onChangeText={setExpectedPrice}
            />
            <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>PKR</Text>
          </View>
        </View>

        {/* Negotiation Toggle */}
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
                Allow Negotiation
              </Text>
              <Text
                style={{
                  color: theme.textSecondary,
                  fontFamily: theme.regular,
                  fontSize: theme.fontXs,
                  marginTop: 2,
                }}
              >
                {negotiable
                  ? "Buyers can send custom price offers"
                  : "Buyers can only buy at the listed price"}
              </Text>
            </View>
            <Switch
              value={negotiable}
              onValueChange={setNegotiable}
              trackColor={{ false: theme.borderColor, true: theme.accentPrimary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      </KeyboardScreen>
    </SafeAreaView>
  );
}
