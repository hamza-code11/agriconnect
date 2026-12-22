// src/features/farmer/ai-scan/ai-scan.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { usePredictCrop } from "@/hooks/useAiScan";
import { createAiScanStyles } from "./ai-scan.styles";

export default function AiScanScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAiScanStyles(theme), [theme]);

  const predict = usePredictCrop();
  const isScanning = predict.isPending;

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const sendForPrediction = async (asset: ImagePicker.ImagePickerAsset) => {
    try {
      const res = await predict.mutateAsync({
        uri: asset.uri,
        fileName: asset.fileName ?? undefined,
        mimeType: asset.mimeType ?? undefined,
      });

      router.push({
        pathname: "/(farmer)/result",
        params: { id: String(res.data.id) },
      } as never);
    } catch (err: any) {
      Alert.alert(
        "Scan Failed",
        err?.response?.data?.message || "Could not analyze image. Please try again."
      );
    }
  };

  const handleTakePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission Required", "You need to allow camera access.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await sendForPrediction(result.assets[0]);
    }
  };

  const handleUploadGallery = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permission Required", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await sendForPrediction(result.assets[0]);
    }
  };

  return (
    <LinearGradient
      colors={[theme.bgSecondary, theme.bgPrimary, theme.bgCard]}
      locations={[0, 0.45, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.gradientBackground}
    >
      <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
        <View style={styles.header}>
          <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={22} color={theme.accentPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>AI Crop Health Scan</Text>
          <Pressable
            style={styles.headerSide}
            onPress={() => router.push("/(farmer)/history" as never)} 
            hitSlop={8}
          >
            <Ionicons name="time-outline" size={22} color={theme.accentPrimary} />
          </Pressable>
        </View>

        <View style={styles.content}>
          <View style={styles.illustrationContainer}>
            <MaterialCommunityIcons
              name="sprout-outline"
              size={72}
              color={theme.accentPrimary}
            />
          </View>

          <Text style={styles.instructionText}>
            Take a clear photo of your crop leaf to check its health.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.cameraBtn,
              (pressed || isScanning) && styles.pressedCamera,
            ]}
            onPress={handleTakePhoto}
            disabled={isScanning}
          >
            {isScanning ? (
              <ActivityIndicator size="large" color={theme.textOnImage} />
            ) : (
              <>
                <Ionicons
                  name="camera-outline"
                  size={38}
                  color={theme.textOnImage}
                />
                <Text style={styles.cameraBtnText}>Take Photo</Text>
              </>
            )}
          </Pressable>

          <Text style={styles.orText}>or</Text>

          <Pressable
            style={({ pressed }) => [
              styles.galleryBtn,
              (pressed || isScanning) && styles.pressedGallery,
            ]}
            onPress={handleUploadGallery}
            disabled={isScanning}
          >
            {isScanning ? (
              <Text style={styles.galleryBtnText}>Analyzing...</Text>
            ) : (
              <Text style={styles.galleryBtnText}>Upload from Gallery</Text>
            )}
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
