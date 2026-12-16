import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useBookingCode } from "@/hooks/useBookingCode";
import { usePublicMachineryDetails } from "@/hooks/usePublicMachineryDetails";
import { createMachineryDetailsStyles } from "./machinery-details.styles";

export default function MachineryDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMachineryDetailsStyles(theme), [theme]);

  const { id } = useLocalSearchParams<{ id: string }>();
  const numericId = Number(id);

  const { details: machine, isLoading } = usePublicMachineryDetails(numericId);

  const { generateCode, isGenerating } = useBookingCode();
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerateCode = async () => {
    if (!machine) return;
    try {
      const res = await generateCode(machine.id);
      setBookingCode(res.code);
      setShowCodeModal(true);
      setCopied(false);
    } catch (e) {}
  };

  // 🔥 Copy Code Function
  const handleCopyCode = async () => {
    if (!bookingCode) return;
    await Clipboard.setStringAsync(bookingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCall = () => {
    if (!machine?.owner?.phone) return;
    Linking.openURL(`tel:${machine.owner.phone.replace(/\s+/g, "")}`);
  };

  const handleMsg = () => {
    if (!machine?.owner?.phone) return;
    Linking.openURL(`sms:${machine.owner.phone.replace(/\s+/g, "")}`);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!machine) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.header}>
          <Pressable style={styles.headerSide} onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Not Found</Text>
          <View style={styles.headerSide} />
        </View>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: theme.textSecondary }}>Machinery not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isAvailable = machine.status === "available";

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Details</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <AppImage
            src={machine.image}
            style={styles.heroImage}
            fallbackText={machine.name.charAt(0)}
          />
          <View style={[styles.availBadge, { backgroundColor: isAvailable ? theme.successLight : theme.dangerLight }]}>
            <View style={[styles.dot, { backgroundColor: isAvailable ? theme.success : theme.danger }]} />
            <Text style={[styles.availText, { color: isAvailable ? theme.success : theme.danger }]}>
              {isAvailable ? "Available" : `Booked (${machine.booked_days} days)`}
            </Text>
          </View>
        </View>

        {/* Machinery Info */}
        <View style={styles.infoSection}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{machine.name}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={16} color={theme.textSecondary} />
            <Text style={styles.metaText}>{machine.location}</Text>
          </View>
          <View style={styles.priceBox}>
            <Text style={styles.priceLabel}>Rent per day</Text>
            <View style={styles.priceValueRow}>
              <Text style={styles.priceValue}>PKR {Number(machine.price_per_day).toLocaleString()}</Text>
              <Text style={styles.priceUnit}>/ day</Text>
            </View>
          </View>
        </View>

        {/* Owner Card */}
        <View style={styles.ownerCard}>
          <Text style={styles.sectionHeading}>Owner</Text>
          <View style={styles.ownerTop}>
            <AppImage
              src={machine.owner.avatar}
              style={styles.ownerAvatarLg}
              fallbackText={machine.owner.name.charAt(0)}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.ownerNameLg}>{machine.owner.name}</Text>
              <View style={styles.row}>
                <Ionicons name="mail-outline" size={13} color={theme.textSecondary} />
                <Text style={styles.ownerMeta}>{machine.owner.email || "N/A"}</Text>
              </View>
              <View style={styles.row}>
                <Ionicons name="call-outline" size={13} color={theme.textSecondary} />
                <Text style={styles.ownerMeta}>{machine.owner.phone || "N/A"}</Text>
              </View>
            </View>
          </View>

          <View style={styles.ownerActions}>
            <Pressable style={[styles.actionBtn, styles.msgBtn]} onPress={handleMsg}>
              <Ionicons name="chatbubble-outline" size={18} color={theme.accentPrimary} />
              <Text style={styles.msgBtnText}>Message</Text>
            </Pressable>
            <Pressable style={[styles.actionBtn, styles.callBtn]} onPress={handleCall}>
              <Ionicons name="call" size={18} color={theme.textOnImage} />
              <Text style={styles.callBtnText}>Call Now</Text>
            </Pressable>
          </View>
        </View>

        {/* Generate Booking Code Button */}
        {isAvailable && (
          <View style={styles.codeSection}>
            <Pressable
              style={[styles.actionBtn, styles.codeBtn]}
              onPress={handleGenerateCode}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name="key-outline" size={18} color={theme.textOnImage} />
                  <Text style={styles.callBtnText}>Generate Booking Code</Text>
                </>
              )}
            </Pressable>
            <Text style={styles.codeHint}>
              Share this code with provider after deal is final
            </Text>
          </View>
        )}

        {/* Owner ki Doosri Machinery */}
        {machine.owner_machinery.length > 0 && (
          <View style={styles.moreSection}>
            <Text style={styles.sectionHeading}>
              More from {machine.owner.name.split(" ")[0]}
            </Text>
            {machine.owner_machinery.map((m) => (
              <Pressable
                key={m.id}
                style={styles.miniCard}
                onPress={() => router.push(`/(farmer)/machinery-details?id=${m.id}` as never)}
              >
                <AppImage
                  src={m.image}
                  style={styles.miniImage}
                  fallbackText={m.name.charAt(0)}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniName} numberOfLines={1}>{m.name}</Text>
                  <View style={styles.row}>
                    <Ionicons name="location-outline" size={11} color={theme.textSecondary} />
                    <Text style={styles.miniMeta}>{m.location}</Text>
                  </View>
                  <Text style={styles.miniPrice}>PKR {Number(m.price_per_day).toLocaleString()} / day</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Booking Code Modal with Copy Button */}
      <Modal visible={showCodeModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Ionicons name="checkmark-circle" size={48} color={theme.success} />
            <Text style={styles.modalTitle}>Booking Code Generated</Text>
            <Text style={styles.modalSubtitle}>
              Share this code with the machinery provider
            </Text>

            {/* 🔥 Code Box with Copy Button */}
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>{bookingCode}</Text>
              <Pressable
                style={[
                  styles.copyBtn,
                  { backgroundColor: copied ? theme.success : theme.accentUltraLight }
                ]}
                onPress={handleCopyCode}
                hitSlop={8}
              >
                <Ionicons
                  name={copied ? "checkmark" : "copy-outline"}
                  size={18}
                  color={copied ? "#FFF" : theme.accentPrimary}
                />
                <Text style={[
                  styles.copyBtnText,
                  { color: copied ? "#FFF" : theme.accentPrimary }
                ]}>
                  {copied ? "Copied!" : "Copy"}
                </Text>
              </Pressable>
            </View>

            <Text style={styles.codeHint}>Valid for 24 hours</Text>

            <Pressable
              style={styles.modalBtn}
              onPress={() => setShowCodeModal(false)}
            >
              <Text style={styles.modalBtnText}>Got it</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
