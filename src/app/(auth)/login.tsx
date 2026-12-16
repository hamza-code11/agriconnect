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

import { saveDeviceToken } from "@/services/notification.service";
import { useAuth } from "@/context/AuthContext";
import { createAuthStyles } from "@/features/auth/auth.styles";
import AuthHeader from "@/features/auth/components/auth-header";
import AuthInput from "@/features/auth/components/auth-input";
import { isValidEmail } from "@/features/auth/validators";
import { useAppTheme } from "@/hooks/use-app-theme";
import { authService } from "@/services/auth.service";

type Errors = { email?: string; password?: string };

export default function LoginScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
    const next: Errors = {};
    if (!isValidEmail(email)) next.email = "Enter a valid email address";
    if (!password) next.password = "Password is required";
    setErrors(next);
    if (Object.keys(next).length) return;

    try {
      setLoading(true);
      
      const response = await authService.login({ email, password });
      await login(response.token, response.user);
      // Register device for push notifications
      void saveDeviceToken();

      // Strict Typing Fix: Hum Expo Router ko force kar rahe hain ke ye paths valid hain
      if (response.user.role === "farmer") {
        router.replace("/(farmer)" as never);
      } else if (response.user.role === "buyer") {
        router.replace("/(buyer)" as never);
      } else if (response.user.role === "labourer") {
        router.replace("/(labour)" as never);
      } else if (response.user.role === "machinery_provider") {
        router.replace("/(machinery)" as never);
      } else {
        router.replace("/(farmer)" as never);
      }

    } catch (error: any) {
      const message = error.response?.data?.message || "Invalid email or password.";
      Alert.alert("Login Failed", message);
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
          <View style={styles.topBar} />

          <AuthHeader
            title="Welcome Back"
            subtitle="Sign in to your AgriConnect account"
          />

          <View style={styles.form}>
            <AuthInput
              label="Email"
              icon="mail-outline"
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              error={errors.email}
              keyboardType="email-address"
              autoComplete="email"
            />

            <AuthInput
              label="Password"
              icon="lock-closed-outline"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              isPassword
              autoComplete="password"
            />

            <View style={styles.rowBetween}>
              <Pressable
                style={styles.rememberRow}
                onPress={() => setRemember((prev) => !prev)}
                hitSlop={8}
              >
                <Ionicons
                  name={remember ? "checkbox" : "square-outline"}
                  size={22}
                  color={remember ? theme.accentPrimary : theme.textMuted}
                />
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>

              <Pressable
                onPress={() => router.push("/(auth)/forgot-password" as never)}
                hitSlop={8}
              >
                <Text style={styles.link}>Forgot Password?</Text>
              </Pressable>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.button,
                (loading || pressed) && styles.buttonDisabled,
              ]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={theme.bgCard} />
              ) : (
                <Text style={styles.buttonText}>Sign In</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <Pressable onPress={() => router.push("/(auth)/register" as never)}>
              <Text style={styles.link}>Sign Up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}