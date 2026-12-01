import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { createAuthStyles } from "@/features/auth/auth.styles";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = Omit<TextInputProps, "style"> & {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  error?: string;
  isPassword?: boolean;
};

export default function AuthInput({
  label,
  icon,
  error,
  isPassword = false,
  ...inputProps
}: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(isPassword);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputContainer,
          focused && styles.inputContainerFocused,
          !!error && styles.inputContainerError,
        ]}
      >
        <Ionicons
          name={icon}
          size={20}
          color={focused ? theme.accentPrimary : theme.textMuted}
        />

        <TextInput
          {...inputProps}
          style={styles.input}
          placeholderTextColor={theme.textLight}
          secureTextEntry={hidden}
          autoCapitalize={inputProps.autoCapitalize ?? "none"}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
        />

        {isPassword && (
          <Pressable onPress={() => setHidden((prev) => !prev)} hitSlop={10}>
            <Ionicons
              name={hidden ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={theme.textMuted}
            />
          </Pressable>
        )}
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

