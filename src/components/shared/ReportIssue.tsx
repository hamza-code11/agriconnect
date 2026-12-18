// src/components/shared/ReportIssue.tsx
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { useAppTheme } from "@/hooks/use-app-theme";
import { api } from "@/lib/api";
import { createReportIssueStyles } from "./ReportIssue.styles";

type ReportType = "app_issue" | "user_issue" | "admin_issue" | "other";

const REPORT_TYPES: { value: ReportType; label: string; desc: string; icon: any }[] = [
  { value: "app_issue", label: "App Issue", desc: "Bug, crash, or something not working", icon: "bug-outline" },
  { value: "user_issue", label: "User Issue", desc: "Problem with another user", icon: "people-outline" },
  { value: "admin_issue", label: "Admin Issue", desc: "Problem with admin or moderation", icon: "shield-outline" },
  { value: "other", label: "Other", desc: "Anything else", icon: "ellipsis-horizontal-circle-outline" },
];

const MAX_IMAGE_SIZE_MB = 5;
const MAX_VOICE_SIZE_MB = 5;
const MAX_IMAGES = 5;
const MAX_VOICES = 5;

type VoiceFile = { uri: string; name: string; size?: number; mimeType?: string };

export default function ReportIssue() {
  const theme = useAppTheme();
  const styles = useMemo(() => createReportIssueStyles(theme), [theme]);
  const { user } = useAuth();
  const { showToast } = useToast();

  const [type, setType] = useState<ReportType>("app_issue");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  const [images, setImages] = useState<string[]>([]);
  const [voices, setVoices] = useState<VoiceFile[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const displayName = user
    ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || "User"
    : "User";

  // ===== Images =====
  const pickImages = async () => {
    if (images.length >= MAX_IMAGES) {
      Alert.alert("Limit Reached", `You can upload maximum ${MAX_IMAGES} images.`);
      return;
    }

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: MAX_IMAGES - images.length,
    });

    if (!result.canceled && result.assets) {
      const valid: string[] = [];
      for (const asset of result.assets) {
        const sizeMB = (asset.fileSize ?? 0) / (1024 * 1024);
        if (sizeMB > MAX_IMAGE_SIZE_MB) {
          Alert.alert("Too Large", `${asset.fileName || "Image"} exceeds ${MAX_IMAGE_SIZE_MB}MB.`);
          continue;
        }
        valid.push(asset.uri);
      }
      setImages((prev) => [...prev, ...valid].slice(0, MAX_IMAGES));
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ===== Voices (multi) =====
  const pickVoices = async () => {
    if (voices.length >= MAX_VOICES) {
      Alert.alert("Limit Reached", `You can upload maximum ${MAX_VOICES} voice files.`);
      return;
    }

    const result = await DocumentPicker.getDocumentAsync({
      type: "audio/*",
      copyToCacheDirectory: true,
      multiple: true,
    });

    if (!result.canceled && result.assets) {
      const valid: VoiceFile[] = [];
      for (const asset of result.assets) {
        if (voices.length + valid.length >= MAX_VOICES) {
          Alert.alert("Limit Reached", `Maximum ${MAX_VOICES} voices allowed.`);
          break;
        }
        const sizeMB = (asset.size ?? 0) / (1024 * 1024);
        if (sizeMB > MAX_VOICE_SIZE_MB) {
          Alert.alert("Too Large", `${asset.name} exceeds ${MAX_VOICE_SIZE_MB}MB.`);
          continue;
        }
        valid.push({
          uri: asset.uri,
          name: asset.name,
          size: asset.size,
          mimeType: asset.mimeType,
        });
      }
      setVoices((prev) => [...prev, ...valid].slice(0, MAX_VOICES));
    }
  };

  const removeVoice = (index: number) => {
    setVoices((prev) => prev.filter((_, i) => i !== index));
  };

  // ===== Submit =====
  const handleSubmit = async () => {
    if (!subject.trim()) {
      Alert.alert("Missing Field", "Please enter a subject.");
      return;
    }
    if (!description.trim()) {
      Alert.alert("Missing Field", "Please describe the issue.");
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("type", type);
      formData.append("subject", subject.trim());
      formData.append("description", description.trim());

      // Images
      images.forEach((uri, idx) => {
        const filename = uri.split("/").pop() || `image_${idx}.jpg`;
        const ext = filename.split(".").pop()?.toLowerCase() || "jpg";
        const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
        formData.append("images[]", {
          uri,
          name: filename,
          type: mime,
        } as any);
      });

      // Voices
      voices.forEach((v, idx) => {
        const ext = v.name.split(".").pop()?.toLowerCase() || "m4a";
        const mime =
          v.mimeType ||
          (ext === "mp3" ? "audio/mpeg"
            : ext === "wav" ? "audio/wav"
              : ext === "ogg" ? "audio/ogg"
                : "audio/m4a");
        formData.append("voices[]", {
          uri: v.uri,
          name: v.name || `voice_${idx}.${ext}`,
          type: mime,
        } as any);
      });

      await api.post("/reports", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      Alert.alert("Success", "Report submitted! Admin will review it.", [
        { text: "OK", onPress: () => router.push("/(farmer)/my-reports" as never) },
      ]);
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Failed to submit report.";
      Alert.alert("Error", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Report an Issue</Text>
        <Pressable
          style={styles.headerSide}
          onPress={() => router.push("/(farmer)/my-reports" as never)}
          hitSlop={8}
        >
          <Ionicons name="list-outline" size={22} color={theme.textPrimary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* User card */}
        <View style={styles.userCard}>
          <AppImage
            src={user?.image}
            style={styles.userAvatar}
            fallbackText={displayName.charAt(0).toUpperCase()}
          />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{displayName}</Text>
            <Text style={styles.userMeta} numberOfLines={1}>
              {user?.email} · {user?.role}
            </Text>
          </View>
        </View>

        <Text style={styles.intro}>
          Facing an issue? Let us know. Fill out the form below and admin will review it.
        </Text>

        {/* Type */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>What is this about?</Text>
          <View style={styles.typeGrid}>
            {REPORT_TYPES.map((t) => {
              const active = type === t.value;
              return (
                <Pressable
                  key={t.value}
                  style={[styles.typeOption, active && styles.typeOptionActive]}
                  onPress={() => setType(t.value)}
                >
                  <Ionicons
                    name={t.icon}
                    size={20}
                    color={active ? theme.accentPrimary : theme.textSecondary}
                  />
                  <Text style={styles.typeLabel}>{t.label}</Text>
                  <Text style={styles.typeDesc}>{t.desc}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Subject */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            Subject <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={subject}
            onChangeText={setSubject}
            placeholder="Short summary of the issue"
            placeholderTextColor={theme.textMuted}
            maxLength={120}
          />
        </View>

        {/* Description */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            Description <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.textarea}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue in detail..."
            placeholderTextColor={theme.textMuted}
            multiline
            maxLength={2000}
          />
          <Text style={styles.charCount}>{description.length}/2000</Text>
        </View>

        {/* Images */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            Images <Text style={styles.optional}>(optional, max {MAX_IMAGES}, {MAX_IMAGE_SIZE_MB}MB each)</Text>
          </Text>
          <Pressable style={styles.uploadBtn} onPress={pickImages}>
            <Ionicons name="image-outline" size={20} color={theme.accentPrimary} />
            <Text style={styles.uploadBtnText}>
              Upload Images {images.length > 0 ? `(${images.length}/${MAX_IMAGES})` : ""}
            </Text>
          </Pressable>

          {images.length > 0 && (
            <View style={styles.imageGrid}>
              {images.map((uri, idx) => (
                <View key={idx} style={styles.imageCard}>
                  <Image source={{ uri }} style={styles.imagePreview} />
                  <Pressable style={styles.removeBtn} onPress={() => removeImage(idx)} hitSlop={6}>
                    <Ionicons name="close" size={14} color="#fff" />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Voices (multi) */}
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>
            Voice Notes <Text style={styles.optional}>(optional, max {MAX_VOICES}, {MAX_VOICE_SIZE_MB}MB each)</Text>
          </Text>
          <Pressable style={styles.uploadBtn} onPress={pickVoices}>
            <Ionicons name="mic-outline" size={20} color={theme.accentPrimary} />
            <Text style={styles.uploadBtnText}>
              Upload Voice Notes {voices.length > 0 ? `(${voices.length}/${MAX_VOICES})` : ""}
            </Text>
          </Pressable>

          {voices.length > 0 && (
            <View style={{ gap: theme.spacingSm }}>
              {voices.map((v, idx) => (
                <View key={idx} style={styles.fileCard}>
                  <Ionicons name="musical-notes" size={24} color={theme.accentPrimary} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.fileName} numberOfLines={1}>{v.name}</Text>
                    {v.size && (
                      <Text style={styles.fileSize}>
                        {(v.size / (1024 * 1024)).toFixed(2)} MB
                      </Text>
                    )}
                  </View>
                  <Pressable style={styles.removeFileBtn} onPress={() => removeVoice(idx)}>
                    <Ionicons name="close-circle" size={20} color={theme.danger} />
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Submit */}
        <Pressable
          style={({ pressed }) => [
            styles.submitBtn,
            (pressed || isSubmitting) && { opacity: 0.7 },
          ]}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="send" size={18} color="#fff" />
              <Text style={styles.submitBtnText}>Submit Report</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
