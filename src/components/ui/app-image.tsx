import { STORAGE_URL } from "@/config/env";
import { useEffect, useState } from "react";
import { Image, ImageStyle, StyleProp, Text, View, ViewStyle } from "react-native";

type Props = {
  src?: string | null;
  alt?: string;
  style?: StyleProp<ViewStyle | ImageStyle>;
  fallbackText?: string;
};

export default function AppImage({ src, alt = "Image", style, fallbackText = "?" }: Props) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (src && !hasError) {
    // Agar src http, https, ya file:// (local picker) se shuru hoti hai, toh waise hi use karein
    const isFullUrl = src.startsWith("http") || src.startsWith("file://") || src.startsWith("data:");
    
    const imageUrl = isFullUrl ? src : `${STORAGE_URL}/${src}`;

    return (
      <Image
        source={{ uri: imageUrl }}
        style={style as any}
        onError={() => setHasError(true)}
        resizeMode="cover"
      />
    );
  }

  return (
    <View style={[style as any, { alignItems: "center", justifyContent: "center" }]}>
      <Text style={{ color: "#000" }}>{fallbackText}</Text>
    </View>
  );
}
