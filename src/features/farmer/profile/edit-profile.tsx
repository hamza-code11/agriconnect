// src/features/farmer/profile/edit-profile.tsx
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
    View
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createEditProfileStyles } from "./edit-profile.styles";

export default function EditProfileScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createEditProfileStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    // User Data (Mock - Baad me API se aayega)
    const [name, setName] = useState("Muhammad Asif");
    const [email] = useState("asif.farmer@example.com"); // Email fixed hai
    const [phone, setPhone] = useState("0300 1234567");

    // Password Fields
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    const handleSave = () => {
        if (!name || !phone) {
            Alert.alert("Error", "Name and Phone cannot be empty.");
            return;
        }

        // Password validation logic
        if (newPassword || confirmPassword) {
            if (!currentPassword) {
                Alert.alert("Error", "Please enter your current password to set a new one.");
                return;
            }
            if (newPassword !== confirmPassword) {
                Alert.alert("Error", "New passwords do not match.");
                return;
            }
            if (newPassword.length < 6) {
                Alert.alert("Error", "New password must be at least 6 characters.");
                return;
            }
            // TODO: API Call to change password
        }

        // TODO: API Call to update profile
        Alert.alert("Success", "Profile updated successfully!");
        router.back();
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
                        <Image 
                            source={{ uri: "https://i.pravatar.cc/150?img=11" }} 
                            style={styles.avatar} 
                        />
                        <Pressable style={styles.editAvatarBtn}>
                            <Ionicons name="camera" size={16} color="#FFF" />
                        </Pressable>
                    </View>
                </View>

                {/* Personal Info Section */}
                <Text style={styles.sectionHeading}>Personal Info</Text>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Full Name</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="person-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.inputText}
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter your name"
                            placeholderTextColor={theme.textMuted}
                        />
                    </View>
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Email Address (Cannot be changed)</Text>
                    {/* 👇 Email Field - Simple Disabled Look 👇 */}
                    <View style={[styles.inputContainer, styles.inputDisabled]}>
                        <Ionicons name="mail-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.inputText, { color: theme.textSecondary }]}
                            value={email}
                            editable={false} // Edit disabled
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
                    style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
                    onPress={handleSave}
                >
                    <Text style={styles.buttonText}>Save Changes</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
