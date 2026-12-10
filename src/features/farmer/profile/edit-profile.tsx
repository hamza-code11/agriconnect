// src/features/farmer/profile/edit-profile.tsx
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAuth } from "@/context/AuthContext";
import { useAppTheme } from "@/hooks/use-app-theme";
import { api } from "@/lib/api";
import { createEditProfileStyles } from "./edit-profile.styles";

export default function EditProfileScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createEditProfileStyles(theme), [theme]);
    const insets = useSafeAreaInsets();
    const { user, updateUser } = useAuth();

    // Form State
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [imageFile, setImageFile] = useState<any>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    
    // Password State
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
    const [isSaving, setIsSaving] = useState(false);

    // Load initial user data
    useEffect(() => {
        if (user) {
            setFirstName(user.first_name || "");
            setLastName(user.last_name || "");
            setEmail(user.email || "");
            setPhone(user.phone || "");
            if (user.image) setImagePreview(null); // AppImage khud DB wali image load karega
        }
    }, [user]);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    const getInitials = () => {
        return `${firstName?.charAt(0) || ""}${lastName?.charAt(0) || ""}`.toUpperCase() || "U";
    };

    // Image Picker Logic
    const handlePickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "You need to grant camera roll permission to change your profile picture.");
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
        });

        if (!result.canceled) {
            const selectedImage = result.assets[0];
            
            // File size check (Max 2MB just like backend)
            if (selectedImage.fileSize && selectedImage.fileSize > 2 * 1024 * 1024) {
                Alert.alert("Error", "Image size must be less than 2MB.");
                return;
            }

            setImageFile(selectedImage);
            setImagePreview(selectedImage.uri);
        }
    };

    const handleSave = async () => {
        if (!firstName.trim() || !email.trim() || !phone.trim()) {
            Alert.alert("Error", "Name, Email, and Phone cannot be empty.");
            return;
        }

        if (newPassword || confirmPassword) {
            if (!currentPassword) {
                Alert.alert("Error", "Please enter your current password.");
                return;
            }
            if (newPassword !== confirmPassword) {
                Alert.alert("Error", "New passwords do not match.");
                return;
            }
            if (newPassword.length < 8) {
                Alert.alert("Error", "New password must be at least 8 characters.");
                return;
            }
        }

        setIsSaving(true);
        try {
            // 1. Update Profile (FormData for Image)
            const formData = new FormData();
            formData.append("first_name", firstName);
            formData.append("last_name", lastName);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("_method", "PUT");

            if (imageFile) {
                const uriParts = imageFile.uri.split(".");
                const fileType = uriParts[uriParts.length - 1];
                
                formData.append("image", {
                    uri: imageFile.uri,
                    name: `photo.${fileType}`,
                    type: `image/${fileType}`,
                } as any);
            }

            const res = await api.post("/user", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            await updateUser(res.data.user);

            // 2. Update Password (Agar fields bhari hain)
            if (newPassword) {
                await api.put("/change-password", {
                    current_password: currentPassword,
                    password: newPassword,
                    password_confirmation: confirmPassword,
                });
            }

            Alert.alert("Success", "Profile updated successfully!");
            router.back();
            
        } catch (error: any) {
            Alert.alert(
                "Update Failed", 
                error.response?.data?.message || "Something went wrong while saving."
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={24} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Edit Profile</Text>
                <View style={styles.headerSide} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Profile Image Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarContainer}>
                        <AppImage 
                            src={imagePreview || user?.image} 
                            alt="Avatar"
                            style={styles.avatar} 
                            fallbackText={getInitials()}
                        />
                        <Pressable style={styles.editAvatarBtn} onPress={handlePickImage}>
                            <Ionicons name="camera" size={16} color="#FFF" />
                        </Pressable>
                    </View>
                </View>

                {/* Personal Info Section */}
                <Text style={styles.sectionHeading}>Personal Info</Text>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>First Name</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="person-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={firstName}
                            onChangeText={setFirstName}
                            placeholder="Enter first name"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Last Name</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="person-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={lastName}
                            onChangeText={setLastName}
                            placeholder="Enter last name"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Email Address</Text>
                    <View style={[styles.inputContainer, styles.inputDisabled]}>
                        <Ionicons name="mail-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.inputText, { color: theme.textSecondary }]}
                            value={email}
                            editable={false}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Phone Number</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="call-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={phone}
                            onChangeText={setPhone}
                            keyboardType="phone-pad"
                            placeholder="0300 1234567"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                {/* Password Change Section */}
                <Text style={[styles.sectionHeading, { marginTop: 24 }]}>Change Password</Text>
                <Text style={styles.sectionSubText}>Leave blank if you don't want to change it.</Text>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Current Password</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-open-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={currentPassword}
                            onChangeText={setCurrentPassword}
                            secureTextEntry
                            placeholder="Enter current password"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>New Password</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="key-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={newPassword}
                            onChangeText={setNewPassword}
                            secureTextEntry
                            placeholder="Enter new password"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Confirm New Password</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="checkmark-done-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry
                            placeholder="Confirm new password"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

            </ScrollView>

            {/* Footer Save Button */}
            <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, theme.spacingMd) }]}>
                <Pressable
                    style={({ pressed }) => [
                        styles.button, 
                        (pressed || isSaving) && styles.buttonPressed
                    ]}
                    onPress={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>Save Changes</Text>
                    )}
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
