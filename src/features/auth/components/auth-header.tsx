import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { Text, View } from "react-native";

import { createAuthStyles } from "@/features/auth/auth.styles";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  title: string;
  subtitle: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function AuthHeader({ title, subtitle, icon = "leaf" }: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);

  return (
    <View style={styles.header}>
      <View style={styles.logoCircle}>
        <Ionicons name={icon} size={34} color={theme.accentPrimary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

