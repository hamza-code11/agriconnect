import * as SplashScreen from "expo-splash-screen";
import { useRef } from "react";
import { Animated, Image, StyleSheet } from "react-native";

type Props = {
  onFinish: () => void;
  duration?: number; // splash kitni der dikhe (ms)
};

export default function AppSplash({ onFinish, duration = 2000 }: Props) {
  const opacity = useRef(new Animated.Value(1)).current;
  const loaded = useRef(false);

  const handleReady = async () => {
    if (loaded.current) return;
    loaded.current = true;

    // Image load ho gayi, ab native splash hatayen
    await SplashScreen.hideAsync();

    Animated.sequence([
      Animated.delay(duration),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start(() => onFinish());
  };

  return (
    <Animated.View
      style={[styles.overlay, { opacity }]}
      pointerEvents="none"
    >
      <Image
        source={require("@/assets/images/splash-logo.png")}
        style={styles.image}
        resizeMode="cover"
        onLoadEnd={handleReady}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 999,
    backgroundColor: "#DCEAF3",
  },

  image: {
    width: "100%",
    height: "100%",
  },
});