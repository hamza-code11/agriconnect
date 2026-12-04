// src/features/farmer/sell-crop/add-sell-crop.tsx
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker"; // 👈 Image Picker Import
import { router } from "expo-router";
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

import { useAppTheme } from "@/hooks/use-app-theme";
import { createAddSellCropStyles } from "./add-sell-crop.styles";
import { addSellCrop } from "@/data/mockSellCrops";

export default function AddSellCropScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createAddSellCropStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    // Form States
    const [cropName, setCropName] = useState("");
    const [cropType, setCropType] = useState("");
    const [quantity, setQuantity] = useState("");
    const [expectedPrice, setExpectedPrice] = useState("");
    
    // 👇 Image State (ab URL ki jagah local URI save hoga)
    const [imageUri, setImageUri] = useState<string | null>(null); 

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    // 👇 Gallery se image pick karne ka function
    const pickImage = async () => {
        // Permission maangein
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to allow access to your photos to upload an image.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'], // Sirf images allow karein
            allowsEditing: true,
            aspect: [16, 9], // Image ko thoda wide crop karne ke liye
            quality: 0.8,
        });

        if (!result.canceled) {
            setImageUri(result.assets[0].uri);
        }
    };

    const handlePost = () => {
        if (!cropName || !cropType || !quantity || !expectedPrice) {
            alert("Please fill all required fields");
            return;
        }

        // Agar image select nahi ki, to default unsplash image lag jayegi
        const finalImage = imageUri || "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80&auto=format&fit=crop";

        addSellCrop({
            id: Date.now(),
            cropName,
            cropType,
            quantity,
            expectedPrice,
            image: finalImage, // 👈 Selected URI ya default URL pass hoga
            status: "Open",
            postedOn: "Just Now",
            offers: [],
        });

        alert("Crop listed for sale successfully!");
        router.back();
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Sell Crop</Text>
                <View style={styles.headerSide} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* 👇 TOP AREA AB IMAGE BOX BAN GAYA HAI 👇 */}
                <View style={styles.topArea}>
                    <Pressable 
                        onPress={pickImage} 
                        style={styles.imageUploadBox}
                    >
                        {imageUri ? (
                            <>
                                <Image 
                                    source={{ uri: imageUri }} 
                                    style={styles.uploadedImage} 
                                    resizeMode="cover"
                                />
                                {/* Image change karne ka chota icon overlay */}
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

                {/* Crop Type */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Crop Type</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            placeholder="e.g. Basmati, Gandum"
                            placeholderTextColor={theme.textMuted}
                            value={cropType}
                            onChangeText={setCropType}
                        />
                    </View>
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
                        <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>
                            PKR
                        </Text>
                    </View>
                </View>

            </ScrollView>

            <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
                <Pressable
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={handlePost}
                >
                    <Text style={styles.buttonText}>List Crop</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}