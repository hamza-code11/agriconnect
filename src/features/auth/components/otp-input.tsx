import type { ComponentRef } from "react";
import { useMemo, useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { createAuthStyles } from "@/features/auth/auth.styles";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
};

export default function OtpInput({ value, onChange, length = 6 }: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createAuthStyles(theme), [theme]);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);

  const activeIndex = Math.min(value.length, length - 1);

  return (
    <Pressable style={styles.otpRow} onPress={() => inputRef.current?.focus()}>
      {Array.from({ length }).map((_, index) => {
        const char = value[index] ?? "";
        const isActive = focused && index === activeIndex;

        return (
          <View
            key={index}
            style={[
              styles.otpBox,
              !!char && styles.otpBoxFilled,
              isActive && styles.otpBoxActive,
            ]}
          >
            <Text style={styles.otpText}>{char}</Text>
          </View>
        );
      })}

      {/* Hidden input: asal typing yahan hoti hai */}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(text) =>
          onChange(text.replace(/\D/g, "").slice(0, length))
        }
        keyboardType="number-pad"
        maxLength={length}
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        caretHidden
        style={styles.otpHiddenInput}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </Pressable>
  );
}
