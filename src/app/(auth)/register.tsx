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
import { isValidEmail, isValidPassword } from "@/features/auth/validators";
import { useAppTheme } from "@/hooks/use-app-theme";
import { authService } from "@/services/auth.service";

type Errors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
};

const ROLES = [
  { label: "Farmer", value: "farmer" },
  { label: "Buyer", value: "buyer" },
  { label: "Labour", value: "labourer" },
  { label: "Machinery", value: "machinery_provider" },
];

export default function RegisterScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("farmer");
  
  // Dropdown open/close state
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const next: Errors = {};
    if (firstName.trim().length < 2) next.firstName = "Enter first name";
    if (lastName.trim().length < 2) next.lastName = "Enter last name";
    if (!isValidEmail(email)) next.email = "Enter a valid email address";
    if (phone.trim().length < 10) next.phone = "Enter a valid phone number";
    if (!isValidPassword(password)) next.password = "Password must be at least 8 characters";
    if (confirmPassword !== password) next.confirmPassword = "Passwords do not match";

    setErrors(next);
    if (Object.keys(next).length) return;

    try {
      setLoading(true);

      await authService.register({
        first_name: firstName,
        last_name: lastName,
        email,
        phone,
        password,
        password_confirmation: confirmPassword,
        role,
      });

      Alert.alert(
        "Registration Successful",
        "Your account has been created and is pending Admin approval. You will be able to login once approved.",
        [{ text: "OK", onPress: () => router.replace("/(auth)/login" as never) }]
      );

    } catch (error: any) {
      const message = error.response?.data?.message || "Something went wrong during registration.";
      Alert.alert("Registration Failed", message);
    } finally {
      setLoading(false);
    }
  };

  // Find selected role label
  const selectedRoleLabel = ROLES.find((r) => r.value === role)?.label || "Select Role";

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topBar} />

          <AuthHeader
            title="Create Account"
            subtitle="Join AgriConnect and start growing"
          />

          <View style={styles.form}>
            <AuthInput
              label="First Name"
              icon="person-outline"
              placeholder="Enter first name"
              value={firstName}
              onChangeText={setFirstName}
              error={errors.firstName}
              autoCapitalize="words"
            />

            <AuthInput
              label="Last Name"
              icon="person-outline"
              placeholder="Enter last name"
              value={lastName}
              onChangeText={setLastName}
              error={errors.lastName}
              autoCapitalize="words"
            />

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
              label="Phone Number"
              icon="call-outline"
              placeholder="Enter phone number"
              value={phone}
              onChangeText={setPhone}
              error={errors.phone}
              keyboardType="phone-pad"
            />

            {/* Dropdown Role Selector */}
            <View style={styles.field}>
              <Text style={styles.label}>I am a</Text>
              
              <Pressable
                style={[
                  styles.inputContainer,
                  { justifyContent: "space-between", marginTop: 8 },
                  isRoleDropdownOpen && styles.inputContainerFocused
                ]}
                onPress={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Ionicons name="briefcase-outline" size={20} color={theme.textMuted} />
                  <Text style={{ color: theme.textPrimary, fontFamily: theme.regular, fontSize: theme.fontMd }}>
                    {selectedRoleLabel}
                  </Text>
                </View>
                <Ionicons 
                  name={isRoleDropdownOpen ? "chevron-up" : "chevron-down"} 
                  size={20} 
                  color={theme.textMuted} 
                />
              </Pressable>

              {/* Dropdown Options */}
              {isRoleDropdownOpen && (
                <View
                  style={{
                    marginTop: 4,
                    backgroundColor: theme.bgCard,
                    borderWidth: 1,
                    borderColor: theme.borderColor,
                    borderRadius: theme.radiusMd,
                    overflow: "hidden",
                    zIndex: 10,
                  }}
                >
                  {ROLES.map((r, index) => (
                    <Pressable
                      key={r.value}
                      style={({ pressed }) => [
                        {
                          paddingVertical: 12,
                          paddingHorizontal: 16,
                          borderBottomWidth: index !== ROLES.length - 1 ? 1 : 0,
                          borderBottomColor: theme.borderLight,
                          backgroundColor: pressed ? theme.bgSecondary : "transparent",
                          flexDirection: "row",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }
                      ]}
                      onPress={() => {
                        setRole(r.value);
                        setIsRoleDropdownOpen(false);
                      }}
                    >
                      <Text style={{ 
                        color: role === r.value ? theme.accentPrimary : theme.textPrimary, 
                        fontFamily: role === r.value ? theme.semiBold : theme.regular,
                        fontSize: theme.fontMd
                      }}>
                        {r.label}
                      </Text>
                      {role === r.value && (
                        <Ionicons name="checkmark" size={18} color={theme.accentPrimary} />
                      )}
                    </Pressable>
                  ))}
                </View>
              )}
            </View>

            <AuthInput
              label="Password"
              icon="lock-closed-outline"
              placeholder="Create a password"
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              isPassword
            />

            <AuthInput
              label="Confirm Password"
              icon="shield-checkmark-outline"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              error={errors.confirmPassword}
              isPassword
            />

            <Pressable
              style={({ pressed }) => [
                styles.button,
                (loading || pressed) && styles.buttonDisabled,
              ]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={theme.bgCard} />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Pressable onPress={() => router.replace("/(auth)/login" as never)}>
              <Text style={styles.link}>Sign In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
