import { LinearGradient } from "expo-linear-gradient";
import { type ReactNode, useMemo } from "react";
import {
  Image,
  type ImageSourcePropType,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  image: ImageSourcePropType;
  children: ReactNode;
};

export default function HeroBackground({ image, children }: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} resizeMode="cover" />
      <LinearGradient
        colors={[`${theme.bgPrimary}00`, theme.bgPrimary]}
        style={styles.fade}
        pointerEvents="none"
      />
      <View
        style={[styles.content, { paddingTop: insets.top + theme.spacingSm }]}
      >
        {children}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      overflow: "hidden",
    },
    image: {
      ...StyleSheet.absoluteFill,
      width: "100%",
      height: "100%",
    },
    fade: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 160,
    },
    content: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingLg,
      gap: theme.spacingMd,
    },
  });