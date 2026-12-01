
import { useEffect, useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import type { Theme } from "@/constants/theme";

type Props = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  theme: Theme;
  index: number;
};

export default function OnboardingSlide({
  title,
  description,
  icon,
  theme,
  index,
}: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    opacity.setValue(0);
    translateY.setValue(20);

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        speed: 12,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, [index, opacity, translateY]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },

    illustration: {
      width: 270,
      height: 270,
      borderRadius: 135,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
    },

    innerCircle: {
      width: 190,
      height: 190,
      borderRadius: 100,
      backgroundColor: theme.bgCard,
      alignItems: "center",
      justifyContent: "center",
    },

    icon: {
      color: theme.accentPrimary,
    },

    decoration: {
      position: "absolute",
      width: 65,
      height: 65,
      borderRadius: 35,
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      right: 5,
      top: 25,
      borderWidth: 5,
      borderColor: theme.bgPrimary,
    },

    bottomDecoration: {
      position: "absolute",
      left: 12,
      bottom: 30,
      width: 48,
      height: 48,
      borderRadius: 25,
      backgroundColor: theme.accentTertiary,
      alignItems: "center",
      justifyContent: "center",
    },

    content: {
      marginTop: 42,
      alignItems: "center",
      paddingHorizontal: 12,
    },

    title: {
      color: theme.textPrimary,
      fontSize: theme.font3Xl,
      fontWeight: "800",
      textAlign: "center",
      lineHeight: 37,
    },

    description: {
      color: theme.textSecondary,
      fontSize: theme.fontMd,
      lineHeight: 25,
      textAlign: "center",
      marginTop: theme.spacingMd,
      maxWidth: 310,
    },
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.illustration}>
        <View style={styles.innerCircle}>
          <Ionicons
            name={icon}
            size={100}
            style={styles.icon}
          />
        </View>

        <View style={styles.decoration}>
          <Ionicons name="leaf" size={29} color="#FFFFFF" />
        </View>

        <View style={styles.bottomDecoration}>
          <Ionicons
            name="leaf-outline"
            size={25}
            color={theme.accentPrimaryDark}
          />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.description}>
          {description}
        </Text>
      </View>
    </Animated.View>
  );
}
