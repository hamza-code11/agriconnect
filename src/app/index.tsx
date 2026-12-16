
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Image, Pressable, StatusBar, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import OnboardingPagination from "@/components/onboarding/onboarding-pagination";
import { createStyles } from "@/components/onboarding/onboarding.styles";
import { useAuth } from "@/context/AuthContext";
import { useAppTheme } from "@/hooks/use-app-theme";

const slides = [
  {
    title: "Manage Your Farm\nMore Easily",
    description:
      "Track crops, hire labour, rent machinery and grow your farm with smart tools.",
  },
];

export default function OnboardingScreen() {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();

  const { user, loading } = useAuth();

  const styles = useMemo(
    () => createStyles(theme, insets.top, insets.bottom),
    [theme, insets.top, insets.bottom]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  // Redirect logged-in users to their respective dashboard
  useEffect(() => {
    if (loading) return;

    if (user) {
      switch (user.role) {
        case "farmer":
          router.replace("/(farmer)/(tabs)");
          break;

        case "buyer":
          router.replace("/(buyer)/(tabs)");
          break;

        case "labourer":
          router.replace("/(labour)/(tabs)");
          break;

        case "machinery_provider":
          router.replace("/(machinery)/(tabs)");
          break;

        default:
          router.replace("/(auth)/login");
      }
    }
  }, [user, loading]);

  const isLast = activeIndex === slides.length - 1;

  const fadeColor = theme.bgPrimary;
  const fadeTransparent = `${theme.bgPrimary}00`;

  const handleNext = () => {
    if (!isLast) {
      setActiveIndex((prev) => prev + 1);
      return;
    }

    router.push("/(auth)/login" as never);
  };

  // Wait until stored authentication is verified
  if (loading || user) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Farmer Illustration */}
      <View style={styles.illustrationContainer}>
        <View style={styles.imageWrapper}>
          <Image
            source={require("@/assets/images/farmer-onboarding.png")}
            style={styles.illustration}
            resizeMode="cover"
          />

          <LinearGradient
            colors={[fadeTransparent, fadeColor]}
            style={styles.fadeBottom}
            pointerEvents="none"
          />
        </View>

        {activeIndex > 0 && (
          <Pressable
            style={styles.backButton}
            onPress={() => setActiveIndex((prev) => prev - 1)}
            hitSlop={10}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={theme.textPrimary}
            />
          </Pressable>
        )}
      </View>

      {/* Slide Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{slides[activeIndex].title}</Text>

        <Text style={styles.description}>
          {slides[activeIndex].description}
        </Text>
      </View>

      {/* Pagination */}
      <View style={styles.pagination}>
        <OnboardingPagination
          total={slides.length}
          activeIndex={activeIndex}
          theme={theme}
          onSelect={setActiveIndex}
        />
      </View>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.8 : 1 },
          ]}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}
