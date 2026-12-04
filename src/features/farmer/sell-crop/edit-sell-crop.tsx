// src/features/farmer/sell-crop/edit-sell-crop.tsx
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { centralSellCrops, updateSellCrop } from "@/data/mockSellCrops";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createEditSellCropStyles } from "./edit-sell-crop.styles";

export default function EditSellCropScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createEditSellCropStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    const { id } = useLocalSearchParams();
    const numericId = Number(id);

    // Crop find karein
    const crop = useMemo(() => centralSellCrops.find((c) => c.id === numericId), [numericId]);

    if (!crop) {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Listing not found!</Text>
                    <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
                        <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

    // Form States (Purane data se pre-filled)
    const [cropName, setCropName] = useState(crop.cropName);
    const [cropType, setCropType] = useState(crop.cropType);
    const [quantity, setQuantity] = useState(crop.quantity);
    const [expectedPrice, setExpectedPrice] = useState(crop.expectedPrice);
    const [imageUri, setImageUri] = useState<string>(crop.image);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)/my-sell-crops" as never);
    };

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to upload an image.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [16, 9],
            quality: 0.8,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const handleSave = () => {
        if (!cropName || !cropType || !quantity || !expectedPrice) {
            alert("Please fill all required fields");
            return;
        }

        updateSellCrop({
            ...crop,
            cropName,
            cropType,
            quantity,
            expectedPrice,
            image: imageUri,
        });

        alert("Crop listing updated successfully!");
        router.back();
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Edit Crop</Text>
                <View style={styles.headerSide} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.topArea}>
                    <Pressable onPress={pickImage} style={styles.imageUploadBox}>
                        {imageUri ? (
                            <>
                                <Image source={{ uri: imageUri }} style={styles.uploadedImage} resizeMode="cover" />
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
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Crop Name</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            value={cropName}
                            onChangeText={setCropName}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Crop Type</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            value={cropType}
                            onChangeText={setCropType}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Quantity</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            value={quantity}
                            onChangeText={setQuantity}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Expected Price / Maund</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            keyboardType="numeric"
                            value={expectedPrice}
                            onChangeText={setExpectedPrice}
                        />
                        <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>
                            PKR
                        </Text>
                    </View>
                </View>
            </ScrollView>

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
