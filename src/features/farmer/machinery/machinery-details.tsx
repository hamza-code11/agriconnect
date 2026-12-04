// src/features/farmer/machinery/machinery-details.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import {
    Image,
    Linking,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { machineryList } from "../../../data/mockMachinery"; // Aapka mock data
import { createMachineryDetailsStyles } from "./machinery-details.styles";

export default function MachineryDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMachineryDetailsStyles(theme), [theme]);
  
  // URL se id nikal rahe hain (e.g. machinery-details?id=1)
  const { id } = useLocalSearchParams<{ id: string }>();

  const machine = machineryList.find((m) => m.id.toString() === id);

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

  // Same owner ki baaki machinery (khud ko chhod ke)
  const ownerMachinery = machineryList.filter(
    (m) => m.ownerPhone === machine.ownerPhone && m.id !== machine.id
  );

  const handleCall = () => {
    Linking.openURL(`tel:${machine.ownerPhone.replace(/\s+/g, "")}`);
  };
  const handleMsg = () => {
    Linking.openURL(`sms:${machine.ownerPhone.replace(/\s+/g, "")}`);
  };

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
          <Image source={{ uri: machine.image }} style={styles.heroImage} resizeMode="cover" />
          <View style={[styles.availBadge, { backgroundColor: machine.isAvailable ? theme.successLight : theme.dangerLight }]}>
            <View style={[styles.dot, { backgroundColor: machine.isAvailable ? theme.success : theme.danger }]} />
            <Text style={[styles.availText, { color: machine.isAvailable ? theme.success : theme.danger }]}>
              {machine.isAvailable ? "Available" : "Not Available"}
            </Text>
          </View>
        </View>

        {/* Machinery Info */}
        <View style={styles.infoSection}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{machine.name}</Text>
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>{machine.type}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Ionicons name="location-outline" size={16} color={theme.textSecondary} />
            <Text style={styles.metaText}>{machine.location}</Text>
          </View>

          <View style={styles.priceBox}>
            <Text style={styles.priceLabel}>Rent per day</Text>
            <View style={styles.priceValueRow}>
              <Text style={styles.priceValue}>PKR {machine.pricePerDay.toLocaleString()}</Text>
              <Text style={styles.priceUnit}>/ day</Text>
            </View>
          </View>
        </View>

        {/* Owner Card */}
        <View style={styles.ownerCard}>
          <Text style={styles.sectionHeading}>Owner</Text>
          <View style={styles.ownerTop}>
            <Image source={{ uri: machine.ownerAvatar }} style={styles.ownerAvatarLg} />
            <View style={{ flex: 1 }}>
              <Text style={styles.ownerNameLg}>{machine.ownerName}</Text>
              <View style={styles.row}>
                <Ionicons name="mail-outline" size={13} color={theme.textSecondary} />
                <Text style={styles.ownerMeta}>{machine.ownerEmail || "email@example.com"}</Text>
              </View>
              <View style={styles.row}>
                <Ionicons name="call-outline" size={13} color={theme.textSecondary} />
                <Text style={styles.ownerMeta}>{machine.ownerPhone}</Text>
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

        {/* Owner ki Doosri Machinery */}
        {ownerMachinery.length > 0 && (
          <View style={styles.moreSection}>
            <Text style={styles.sectionHeading}>More from {machine.ownerName.split(" ")[0]}</Text>
            {ownerMachinery.map((m) => (
              <Pressable
                key={m.id}
                style={styles.miniCard}
                onPress={() => router.push(`/(farmer)/machinery-details?id=${m.id}` as never)}
              >
                <Image source={{ uri: m.image }} style={styles.miniImage} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniName} numberOfLines={1}>{m.name}</Text>
                  <View style={styles.row}>
                    <Ionicons name="location-outline" size={11} color={theme.textSecondary} />
                    <Text style={styles.miniMeta}>{m.location}</Text>
                  </View>
                  <Text style={styles.miniPrice}>PKR {m.pricePerDay.toLocaleString()} / day</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
