// src/app/(auth)/reset-password.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { createAuthStyles } from "@/features/auth/auth.styles";
import AuthHeader from "@/features/auth/components/auth-header";
import AuthInput from "@/features/auth/components/auth-input";
import { useAppTheme } from "@/hooks/use-app-theme";
import { authService } from "@/services/auth.service";

export default function ResetPasswordScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);
  const { email, token } = useLocalSearchParams<{ email: string; token: string }>();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!password || password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await authService.resetPassword({
        email,
        reset_token: token,
        password,
        password_confirmation: confirmPassword,
      });

      Alert.alert("Success", "Password reset successfully! Please login with your new password.");
      router.replace("/(auth)/login" as never);

    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          
          <View style={styles.topBar}>
            <Pressable style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
            </Pressable>
          </View>

          <AuthHeader
            title="New Password"
            subtitle="Create a new password for your account."
          />

          <View style={styles.form}>
            <AuthInput
              label="New Password"
              icon="lock-closed-outline"
              placeholder="Enter new password"
              value={password}
              onChangeText={setPassword}
              isPassword
            />

            <AuthInput
              label="Confirm Password"
              icon="lock-closed-outline"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              isPassword
            />

            <Pressable
              style={({ pressed }) => [styles.button, (loading || pressed) && styles.buttonDisabled]}
              onPress={handleReset}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color={theme.bgCard} /> : <Text style={styles.buttonText}>Reset Password</Text>}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
