// src/app/(auth)/forgot-password.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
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
import { isValidEmail } from "@/features/auth/validators";
import { useAppTheme } from "@/hooks/use-app-theme";
import { authService } from "@/services/auth.service";

export default function ForgotPasswordScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (!isValidEmail(email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await authService.forgotPassword(email);
      
      Alert.alert("Success", "OTP has been sent to your email address.");
      // OTP screen par bhejein aur email pass karein
      router.push({ 
        pathname: "/(auth)/verify-otp", 
        params: { email } 
      } as never);

    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Something went wrong.");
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
            title="Forgot Password?"
            subtitle="Enter your email address and we'll send you an OTP to reset your password."
          />

          <View style={styles.form}>
            <AuthInput
              label="Email"
              icon="mail-outline"
              placeholder="Enter your registered email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoComplete="email"
            />

            <Pressable
              style={({ pressed }) => [styles.button, (loading || pressed) && styles.buttonDisabled]}
              onPress={handleSendOtp}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color={theme.bgCard} /> : <Text style={styles.buttonText}>Send OTP</Text>}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}