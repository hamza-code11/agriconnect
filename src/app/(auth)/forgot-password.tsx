import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AuthHeader from "@/features/auth/components/auth-header";
import AuthInput from "@/features/auth/components/auth-input";
import OtpInput from "@/features/auth/components/otp-input";
import { createAuthStyles } from "@/features/auth/auth.styles";
import { isValidEmail, isValidPassword } from "@/features/auth/validators";
import { useAppTheme } from "@/hooks/use-app-theme";

type Step = 1 | 2 | 3;

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function ForgotPasswordScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);

  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [confirmError, setConfirmError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(0);

  // Resend timer
  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const content = {
    1: {
      title: "Forgot Password?",
      subtitle: "Enter your email and we will send you a 6-digit code",
      icon: "mail-outline" as const,
      button: "Send Code",
    },
    2: {
      title: "Verify Code",
      subtitle: `Enter the 6-digit code sent to\n${email.trim()}`,
      icon: "keypad-outline" as const,
      button: "Verify",
    },
    3: {
      title: "Reset Password",
      subtitle: "Create a new password for your account",
      icon: "lock-closed-outline" as const,
      button: "Reset Password",
    },
  }[step];

  const handleBack = () => {
    setError(undefined);
    setConfirmError(undefined);
    if (step === 1) {
      router.back();
      return;
    }
    setStep((prev) => (prev - 1) as Step);
  };

  const sendOtp = async () => {
    // TODO: send OTP API call yahan lagayen
    setSeconds(RESEND_SECONDS);
  };

  const handleResend = async () => {
    if (seconds > 0) return;
    setOtp("");
    await sendOtp();
  };

  const handleNext = async () => {
    setError(undefined);
    setConfirmError(undefined);

    if (step === 1) {
      if (!isValidEmail(email)) {
        setError("Enter a valid email address");
        return;
      }
      try {
        setLoading(true);
        await sendOtp();
        setStep(2);
      } finally {
        setLoading(false);
      }
      return;
    }

    if (step === 2) {
      if (otp.length !== OTP_LENGTH) {
        setError("Enter the 6-digit code");
        return;
      }
      try {
        setLoading(true);
        // TODO: verify OTP API call yahan lagayen
        setStep(3);
      } finally {
        setLoading(false);
      }
      return;
    }

    // Step 3
    let invalid = false;
    if (!isValidPassword(password)) {
      setError("Password must be at least 8 characters");
      invalid = true;
    }
    if (confirmPassword !== password) {
      setConfirmError("Passwords do not match");
      invalid = true;
    }
    if (invalid) return;

    try {
      setLoading(true);
      // TODO: reset password API call yahan lagayen
      router.replace("/(auth)/login" as never);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back button */}
          <View style={styles.topBar}>
            <Pressable style={styles.backButton} onPress={handleBack} hitSlop={10}>
              <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
            </Pressable>
          </View>

          <AuthHeader
            title={content.title}
            subtitle={content.subtitle}
            icon={content.icon}
          />

          <View style={styles.form}>
            {step === 1 && (
              <AuthInput
                label="Email"
                icon="mail-outline"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                error={error}
                keyboardType="email-address"
                autoComplete="email"
              />
            )}

            {step === 2 && (
              <View style={styles.field}>
                <OtpInput value={otp} onChange={setOtp} length={OTP_LENGTH} />
                {!!error && <Text style={styles.errorText}>{error}</Text>}

                <View style={styles.resendRow}>
                  <Text style={styles.footerText}>Didn't get the code?</Text>
                  <Pressable onPress={handleResend} disabled={seconds > 0}>
                    <Text
                      style={[
                        styles.link,
                        seconds > 0 && { color: theme.textMuted },
                      ]}
                    >
                      {seconds > 0 ? `Resend in ${seconds}s` : "Resend"}
                    </Text>
                  </Pressable>
                </View>
              </View>
            )}

            {step === 3 && (
              <>
                <AuthInput
                  label="New Password"
                  icon="lock-closed-outline"
                  placeholder="Enter new password"
                  value={password}
                  onChangeText={setPassword}
                  error={error}
                  isPassword
                />

                <AuthInput
                  label="Confirm Password"
                  icon="shield-checkmark-outline"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  error={confirmError}
                  isPassword
                />
              </>
            )}

            <Pressable
              style={({ pressed }) => [
                styles.button,
                (loading || pressed) && styles.buttonDisabled,
              ]}
              onPress={handleNext}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={theme.bgCard} />
              ) : (
                <Text style={styles.buttonText}>{content.button}</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Remember your password?</Text>
            <Pressable onPress={() => router.replace("/(auth)/login" as never)}>
              <Text style={styles.link}>Sign In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
