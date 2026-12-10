// src/app/(auth)/verify-otp.tsx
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

export default function VerifyOtpScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);
  const { email } = useLocalSearchParams<{ email: string }>();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp || otp.length < 6) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);
      const response = await authService.verifyOtp({ email, otp });
      
      // Reset Password screen par bhejein email aur reset_token ke sath
      router.push({ 
        pathname: "/(auth)/reset-password", 
        params: { email, token: response.reset_token } 
      } as never);

    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || "Invalid or expired OTP.");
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
            title="Verify OTP"
            subtitle={`We have sent a 6-digit code to ${email}`}
          />

          <View style={styles.form}>
            <AuthInput
              label="OTP Code"
              icon="keypad-outline"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
            />

            <Pressable
              style={({ pressed }) => [styles.button, (loading || pressed) && styles.buttonDisabled]}
              onPress={handleVerify}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color={theme.bgCard} /> : <Text style={styles.buttonText}>Verify OTP</Text>}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
