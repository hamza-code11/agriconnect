// src/components/ui/toast.tsx
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/hooks/use-app-theme";

export type ToastType = "success" | "error" | "info";

export type ToastData = {
  id: string;
  message: string;
  type: ToastType;
};

type Props = {
  toast: ToastData;
  onHide: (id: string) => void;
};

export default function Toast({ toast, onHide }: Props) {
  const theme = useAppTheme();
  const translateY = useRef(new Animated.Value(-100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Slide In Animation
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Auto Hide after 3.5 seconds
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -100,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => onHide(toast.id));
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast.id, opacity, translateY, onHide]);

  // Icons & Colors based on type
  let iconName: keyof typeof Ionicons.glyphMap = "information-circle";
  let iconColor = theme.accentPrimary;
  let borderColor = theme.accentPrimary;

  if (toast.type === "success") {
    iconName = "checkmark-circle";
    iconColor = theme.success;
    borderColor = theme.success;
  } else if (toast.type === "error") {
    iconName = "alert-circle";
    iconColor = theme.danger;
    borderColor = theme.danger;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: theme.bgCard,
          borderColor: borderColor,
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <Ionicons name={iconName} size={24} color={iconColor} />
      <Text style={[styles.message, { color: theme.textPrimary }]} numberOfLines={3}>
        {toast.message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "90%",
    alignSelf: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Elevation for Android
    elevation: 5,
    marginBottom: 10,
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontFamily: "PlusJakartaSans_500Medium", // Aapki font family ke mutabiq
  },
});
