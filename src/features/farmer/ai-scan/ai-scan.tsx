// src/features/farmer/ai-scan/ai-scan.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createAiScanStyles } from "./ai-scan.styles";

export default function AiScanScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createAiScanStyles(theme), [theme]);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    const handleTakePhoto = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow camera access.");
            return;
        }
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });
        if (!result.canceled) {
            Alert.alert("Success", "Photo captured successfully!");
        }
    };

    const handleUploadGallery = async () => {
        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow gallery access.");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });
        if (!result.canceled) {
            Alert.alert("Success", "Photo selected successfully!");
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
                {/* Header */}
                <View style={styles.header}>
                    <Pressable
                        style={styles.headerSide}
                        onPress={handleBack}
                        hitSlop={8}
                    >
                        <Ionicons
                            name="arrow-back"
                            size={22}
                            color={theme.accentPrimary}
                        />
                    </Pressable>
                    <Text style={styles.headerTitle}>AI Crop Health Scan</Text>
                    <View style={styles.headerSide} />
                </View>

                <View style={styles.content}>
                    {/* Illustration */}
                    <View style={styles.illustrationContainer}>
                        <MaterialCommunityIcons
                            name="sprout-outline"
                            size={72}
                            color={theme.accentPrimary}
                        />
                    </View>

                    {/* Instruction */}
                    <Text style={styles.instructionText}>
                        Take a clear photo of your crop leaf to check its health.
                    </Text>

                    {/* Big camera button */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.cameraBtn,
                            pressed && styles.pressedCamera,
                        ]}
                        onPress={handleTakePhoto}
                    >
                        <Ionicons
                            name="camera-outline"
                            size={38}
                            color={theme.textOnImage}
                        />
                        <Text style={styles.cameraBtnText}>Take Photo</Text>
                    </Pressable>

                    <Text style={styles.orText}>or</Text>

                    {/* Gallery button */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.galleryBtn,
                            pressed && styles.pressedGallery,
                        ]}
                        onPress={handleUploadGallery}
                    >
                        <Text style={styles.galleryBtnText}>Upload from Gallery</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
}