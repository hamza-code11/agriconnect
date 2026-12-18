// src/components/shared/MyReports.tsx
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { STORAGE_URL } from "@/config/env";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMyReports } from "@/hooks/useMyReports";
import { createMyReportsStyles } from "./MyReports.styles";

const TYPE_LABELS: Record<string, string> = {
  app_issue: "App Issue",
  user_issue: "User Issue",
  admin_issue: "Admin Issue",
  other: "Other",
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  reviewing: "Reviewing",
  resolved: "Resolved",
  rejected: "Rejected",
};

const getFileUrl = (path: string) => {
  if (path.startsWith("http") || path.startsWith("file://")) return path;
  return `${STORAGE_URL}/${path}`;
};

const formatDuration = (seconds: number) => {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

export default function MyReports() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyReportsStyles(theme), [theme]);

  const { reports, isLoading, refetch } = useMyReports();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [viewImage, setViewImage] = useState<string | null>(null);
  const [playingVoice, setPlayingVoice] = useState<string | null>(null);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Reports</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={reports}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color={theme.textMuted} />
            <Text style={styles.emptyText}>You have not submitted any reports yet.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const statusClass =
            item.status === "pending"
              ? styles.statusPending
              : item.status === "reviewing"
              ? styles.statusReviewing
              : item.status === "resolved"
              ? styles.statusResolved
              : styles.statusRejected;

          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.subject} numberOfLines={2}>{item.subject}</Text>
                <View style={[styles.statusBadge, statusClass]}>
                  <Text style={styles.statusBadgeText}>{STATUS_LABELS[item.status]}</Text>
                </View>
              </View>

              <Text style={styles.type}>{TYPE_LABELS[item.type]}</Text>
              <Text style={styles.description}>{item.description}</Text>

              {item.images.length > 0 && (
                <View style={styles.imagesSection}>
                  <Text style={styles.sectionLabel}>Images ({item.images.length})</Text>
                  <View style={styles.imageGrid}>
                    {item.images.map((img, idx) => (
                      <Pressable
                        key={idx}
                        style={styles.imageThumb}
                        onPress={() => setViewImage(getFileUrl(img))}
                      >
                        <AppImage src={img} style={styles.imageThumbImg} fallbackText="?" />
                        <View style={styles.imageZoomOverlay}>
                          <Ionicons name="expand-outline" size={14} color="#fff" />
                        </View>
                      </Pressable>
                    ))}
                  </View>
                </View>
              )}

              {item.voices.length > 0 && (
                <View style={styles.voicesSection}>
                  <Text style={styles.sectionLabel}>Voice Notes ({item.voices.length})</Text>
                  {item.voices.map((voice, idx) => {
                    const id = `${item.id}-${idx}`;
                    return (
                      <VoicePlayer
                        key={id}
                        uri={getFileUrl(voice)}
                        label={`Voice ${idx + 1}`}
                        isPlaying={playingVoice === id}
                        onPlay={() => setPlayingVoice(id)}
                        onStop={() => setPlayingVoice(null)}
                      />
                    );
                  })}
                </View>
              )}

              {item.admin_response && (
                <View style={styles.responseBox}>
                  <View style={styles.responseHeader}>
                    <Ionicons name="chatbubble-ellipses" size={14} color={theme.accentPrimary} />
                    <Text style={styles.responseLabel}>Admin Response</Text>
                  </View>
                  <Text style={styles.responseText}>{item.admin_response}</Text>
                  {item.reviewed_at && (
                    <Text style={styles.reviewedAt}>Reviewed: {item.reviewed_at}</Text>
                  )}
                </View>
              )}

              <View style={styles.cardFooter}>
                <Text style={styles.date}>Submitted: {item.created_at}</Text>
              </View>
            </View>
          );
        }}
      />

      <Modal visible={!!viewImage} transparent animationType="fade" onRequestClose={() => setViewImage(null)}>
        <View style={styles.modalOverlay}>
          <Pressable style={styles.modalCloseBtn} onPress={() => setViewImage(null)} hitSlop={8}>
            <Ionicons name="close" size={28} color="#fff" />
          </Pressable>
          {viewImage && (
            <Image source={{ uri: viewImage }} style={styles.fullImage} resizeMode="contain" />
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}



// ===== Voice Player (play / pause + progress) =====
function VoicePlayer({
  uri,
  label,
  isPlaying,
  onPlay,
  onStop,
}: {
  uri: string;
  label: string;
  isPlaying: boolean;
  onPlay: () => void;
  onStop: () => void;
}) {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyReportsStyles(theme), [theme]);
  const player = useAudioPlayer(uri);
  const status = useAudioPlayerStatus(player);

  const current = status?.currentTime ?? 0;
  const duration = status?.duration ?? 0;

  // Audio khatam hone par reset
  useEffect(() => {
    if (status?.didJustFinish) {
      player.seekTo(0);
      onStop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status?.didJustFinish]);

  // Doosri voice play ho to ye wali pause ho jaye
  useEffect(() => {
    if (!isPlaying && player.playing) player.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying]);

  // Unmount par pause
  useEffect(() => {
    return () => {
      try {
        player.pause();
      } catch {}
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePlayPress = () => {
    if (isPlaying) {
      player.pause();
      onStop();
    } else {
      if (duration > 0 && current >= duration - 0.05) {
        player.seekTo(0);
      }
      player.play();
      onPlay();
    }
  };

  const progress = duration > 0 ? Math.min(1, Math.max(0, current / duration)) : 0;

  return (
    <View style={styles.voiceCard}>
      <Pressable style={styles.voicePlayBtn} onPress={handlePlayPress} hitSlop={8}>
        <Ionicons name={isPlaying ? "pause" : "play"} size={18} color="#fff" />
      </Pressable>

      <View style={{ flex: 1 }}>
        <View style={styles.voiceTopRow}>
          <Text style={styles.voiceLabel}>{label}</Text>
          <Text style={styles.voiceTime}>
            {formatDuration(current)} / {formatDuration(duration)}
          </Text>
        </View>

        <View style={styles.voiceProgressTrack} pointerEvents="none">
          <View style={styles.voiceTrackBg} />
          <View style={[styles.voiceProgressFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>
    </View>
  );
}


