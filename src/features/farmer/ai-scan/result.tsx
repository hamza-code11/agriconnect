// src/features/farmer/ai-scan/result.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useCropScanDetail } from "@/hooks/useAiScan";
import { createAiResultStyles } from "./ai-result.styles";

type Lang = "en" | "ur";

const T = {
  en: {
    title: "Scan Report",
    healthyCrop: "Healthy Crop",
    diseaseDetected: "Disease Detected",
    crop: "CROP",
    severity: "Severity",
    confidence: "Confidence",
    about: "About",
    symptoms: "Symptoms",
    treatment: "Treatment",
    prevention: "Prevention",
    scanAnother: "Scan Another Crop",
    loadError: "Could not load report.",
    goBack: "Go Back",
    unknown: "Unknown",
    severityLabels: {
      none: "Healthy",
      mild: "Mild",
      moderate: "Moderate",
      severe: "Severe",
      unknown: "Unknown",
    } as Record<string, string>,
  },
  ur: {
    title: "اسکین رپورٹ",
    healthyCrop: "فصل صحت مند ہے",
    diseaseDetected: "بیماری کا پتہ چلا",
    crop: "فصل",
    severity: "شدت",
    confidence: "اعتماد",
    about: "تفصیل",
    symptoms: "علامات",
    treatment: "علاج",
    prevention: "بچاؤ",
    scanAnother: "دوسری فصل اسکین کریں",
    loadError: "رپورٹ لوڈ نہیں ہو سکی۔",
    goBack: "واپس جائیں",
    unknown: "معلوم نہیں",
    severityLabels: {
      none: "صحت مند",
      mild: "ہلکی",
      moderate: "درمیانی",
      severe: "شدید",
      unknown: "معلوم نہیں",
    } as Record<string, string>,
  },
};

const URDU_FONT = "NotoNastaliqUrdu";

export default function AiResultScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAiResultStyles(theme), [theme]);

  const { id } = useLocalSearchParams<{ id?: string }>();
  const scanId = Number(id);

  const { scan, isLoading, error } = useCropScanDetail(scanId);

  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];

  const isUrdu = lang === "ur";

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/ai-scan" as never);
  };

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ur" : "en"));

  // Urdu text ko right-aligned + Urdu font mein dikhane ke liye helper
  const urduTextStyle = isUrdu
    ? {
      fontFamily: URDU_FONT,
      textAlign: "right" as const,
      writingDirection: "rtl" as const,
      lineHeight: 32,
    }
    : {};

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (error || !scan) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 12 }}>
          <Text style={[{ color: theme.textSecondary }, urduTextStyle]}>{t.loadError}</Text>
          <Pressable onPress={handleBack}>
            <Text style={[{ color: theme.accentPrimary, fontFamily: theme.bold }, urduTextStyle]}>
              {t.goBack}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const report = scan.details;
  const isHealthy = scan.is_healthy;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle]}>{t.title}</Text>
        <Pressable style={styles.headerSide} onPress={toggleLang} hitSlop={8}>
          <Text
            style={[
              styles.langToggleText,
              isUrdu && { fontFamily: URDU_FONT },
            ]}
          >
            {isUrdu ? "EN" : "اردو"}
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <AppImage src={scan.image} style={styles.image} fallbackText="?" />
        </View>

        {/* Status */}
        <View
          style={[
            styles.statusBadge,
            isHealthy ? styles.healthyBadge : styles.diseaseBadge,
          ]}
        >
          <Ionicons
            name={isHealthy ? "checkmark-circle" : "warning"}
            size={20}
            color={isHealthy ? theme.success : theme.danger}
          />
          <Text
            style={[
              styles.statusText,
              { color: isHealthy ? theme.success : theme.danger },
              urduTextStyle,
            ]}
          >
            {isHealthy ? t.healthyCrop : t.diseaseDetected}
          </Text>
        </View>

        {/* Summary Card */}
        <View style={styles.card}>
          <Text style={[styles.label, urduTextStyle]}>{t.crop}</Text>
          <Text style={[styles.cropName, urduTextStyle]}>
            {isUrdu
              ? report?.crop_ur || scan.crop_name || t.unknown
              : scan.crop_name || t.unknown}
          </Text>
          <Text style={[styles.diseaseName, urduTextStyle]}>
            {isUrdu
              ? report?.disease_ur || scan.disease_name || t.unknown
              : scan.disease_name || t.unknown}
          </Text>

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, urduTextStyle]}>{t.severity}</Text>
              <Text style={[styles.value, urduTextStyle]}>
                {t.severityLabels[scan.severity] || t.unknown}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.label, urduTextStyle]}>{t.confidence}</Text>
              <Text style={[styles.value, urduTextStyle]}>
                {scan.confidence.toFixed(1)}%
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(100, scan.confidence)}%`,
                  backgroundColor: isHealthy ? theme.success : theme.accentPrimary,
                },
              ]}
            />
          </View>
        </View>

        {/* Description */}
        {report?.description && (
          <View style={styles.card}>
            <Text style={[styles.sectionTitle, urduTextStyle]}>{t.about}</Text>
            <Text style={[styles.text, urduTextStyle]}>
              {isUrdu
                ? report.description_ur || report.description
                : report.description}
            </Text>
          </View>
        )}

        {/* Symptoms */}
        {report?.symptoms && report.symptoms.length > 0 && (
          <View style={styles.card}>
            <Text style={[styles.sectionTitle, urduTextStyle]}>{t.symptoms}</Text>
            {(isUrdu ? report.symptoms_ur || report.symptoms : report.symptoms).map(
              (s, i) => (
                <View
                  key={i}
                  style={[
                    styles.bulletRow,
                    isUrdu && { flexDirection: "row-reverse" },
                  ]}
                >
                  <Text style={styles.bullet}>•</Text>
                  <Text style={[styles.bulletText, urduTextStyle]}>{s}</Text>
                </View>
              )
            )}
          </View>
        )}

        {/* Treatment */}
        {report?.treatment && report.treatment.length > 0 && (
          <View style={styles.card}>
            <Text style={[styles.sectionTitle, urduTextStyle]}>{t.treatment}</Text>
            {(isUrdu ? report.treatment_ur || report.treatment : report.treatment).map(
              (s, i) => (
                <View
                  key={i}
                  style={[
                    styles.bulletRow,
                    isUrdu && { flexDirection: "row-reverse" },
                  ]}
                >
                  <Text style={styles.bullet}>•</Text>
                  <Text style={[styles.bulletText, urduTextStyle]}>{s}</Text>
                </View>
              )
            )}
          </View>
        )}

        {/* Prevention */}
        {report?.prevention && report.prevention.length > 0 && (
          <View style={styles.card}>
            <Text style={[styles.sectionTitle, urduTextStyle]}>{t.prevention}</Text>
            {(isUrdu ? report.prevention_ur || report.prevention : report.prevention).map(
              (s, i) => (
                <View
                  key={i}
                  style={[
                    styles.bulletRow,
                    isUrdu && { flexDirection: "row-reverse" },
                  ]}
                >
                  <Text style={styles.bullet}>•</Text>
                  <Text style={[styles.bulletText, urduTextStyle]}>{s}</Text>
                </View>
              )
            )}
          </View>
        )}

        {/* Actions */}
        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.replace("/(farmer)/ai-scan" as never)}
        >
          <Ionicons name="scan-outline" size={18} color="#fff" />
          <Text style={[styles.primaryBtnText, urduTextStyle]}>{t.scanAnother}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
