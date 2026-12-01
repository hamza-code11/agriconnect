
import { Pressable, StyleSheet, View } from "react-native";
import type { Theme } from "@/constants/theme";

type Props = {
  total: number;
  activeIndex: number;
  theme: Theme;
  onSelect: (index: number) => void;
};

export default function OnboardingPagination({
  total,
  activeIndex,
  theme,
  onSelect,
}: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <Pressable
          key={index}
          onPress={() => onSelect(index)}
          accessibilityRole="button"
          accessibilityLabel={`Go to slide ${index + 1}`}
          hitSlop={8}
          style={[
            styles.dot,
            {
              width: activeIndex === index ? 27 : 8,
              backgroundColor:
                activeIndex === index
                  ? theme.accentPrimary
                  : theme.accentTertiary,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  dot: {
    height: 8,
    borderRadius: 10,
  },
});
