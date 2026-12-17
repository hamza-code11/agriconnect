// src/features/buyer/crops/crop-detail.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { useBuyerOffers, useCreateBuyerOffer } from "@/hooks/useSellCrops";
import type { CreateBuyerOfferPayload } from "@/types/sell-crop";
import { createCropDetailStyles } from "./crop-detail.styles";
import PurchaseOfferModal from "./purchase-offer-modal";

type FormMode = "purchase" | "offer";

export default function CropDetailScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailStyles(theme), [theme]);
  const { id } = useLocalSearchParams<{ id?: string }>();
  const cropId = Number(id);

  const { crops, isLoading, error, refetch } = usePublicSellCrops();
  const createOffer = useCreateBuyerOffer();
  const isSubmitting = createOffer.isPending;

  // Fetch buyer's own offers to check if already responded to this crop
  const { offers: buyerOffers } = useBuyerOffers();

  const crop = useMemo(
    () => crops.find((c) => c.id === cropId) ?? null,
    [crops, cropId]
  );

  // Check if buyer already made an offer/purchase on this crop
  const existingOffer = useMemo(
    () => buyerOffers.find((o) => o.sell_crop.id === cropId) ?? null,
    [buyerOffers, cropId]
  );

  const [formMode, setFormMode] = useState<FormMode | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)/crops" as never);
  };

  const handleFarmerClick = (farmerId: number) => {
    router.push(`/(buyer)/farmer-profile?id=${farmerId}` as never);
  };

  const handleCall = (phone?: string) => {
    if (!phone) return;
    Linking.openURL(`tel:${phone.replace(/\s+/g, "")}`);
  };

  const handleMsg = (phone?: string) => {
    if (!phone) return;
    Linking.openURL(`sms:${phone.replace(/\s+/g, "")}`);
  };

  const openForm = (mode: FormMode) => {
    setFormMode(mode);
  };

  const handleSubmit = async (payload: CreateBuyerOfferPayload) => {
    try {
      await createOffer.mutateAsync(payload);
      setFormMode(null);
      router.replace("/(buyer)/(tabs)/my-purchases" as never);
    } catch (e) {
      // toast shown by hook
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (error || !crop) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 12 }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold, color: theme.textPrimary }}>
            Listing not found!
          </Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold }}>Retry</Text>
          </Pressable>
          <Pressable onPress={handleBack}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.medium }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOpen = crop.status === "open";
  const canSendOffer = crop.negotiable && isOpen;
  const hasResponded = !!existingOffer;

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Crop Details</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero image */}
        <View style={styles.imageContainer}>
          <AppImage
            src={crop.image}
            style={styles.cropImage}
            fallbackText={crop.crop_name?.charAt(0) || "?"}
          />
        </View>

        {/* Title + price */}
        <View style={styles.card}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.cropName}>{crop.crop_name}</Text>
              <Text style={styles.cropType}>{crop.crop_type}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.price}>
                PKR {Number(crop.expected_price).toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Ionicons name="scale-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.rowText}>
              Quantity: <Text style={{ fontFamily: theme.bold, color: theme.textPrimary }}>{crop.quantity}</Text>
            </Text>
          </View>

          <View style={styles.row}>
            <Ionicons
              name={crop.negotiable ? "pricetags-outline" : "pricetag-outline"}
              size={18}
              color={crop.negotiable ? theme.success : theme.textMuted}
            />
            <Text style={styles.rowText}>
              {crop.negotiable
                ? "Negotiable — you can send custom offers"
                : "Fixed price — not negotiable"}
            </Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="time-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.rowText}>Listed: {crop.created_at}</Text>
          </View>

          <View style={styles.row}>
            <Ionicons name="cube-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.rowText}>
              Status:{" "}
              <Text
                style={{
                  fontFamily: theme.bold,
                  color:
                    crop.status === "open"
                      ? theme.success
                      : crop.status === "sold"
                      ? theme.warning
                      : theme.danger,
                }}
              >
                {crop.status}
              </Text>
            </Text>
          </View>
        </View>

        {/* Already responded banner */}
        {hasResponded && existingOffer && (
          <View
            style={{
              backgroundColor: theme.bgCard,
              borderRadius: theme.radiusMd,
              borderWidth: 1,
              borderColor:
                existingOffer.status === "accepted"
                  ? theme.success
                  : existingOffer.status === "rejected"
                  ? theme.danger
                  : theme.warning,
              padding: theme.spacingMd,
              flexDirection: "row",
              alignItems: "center",
              gap: theme.spacingSm,
            }}
          >
            <Ionicons
              name={
                existingOffer.status === "accepted"
                  ? "checkmark-circle"
                  : existingOffer.status === "rejected"
                  ? "close-circle"
                  : "time"
              }
              size={22}
              color={
                existingOffer.status === "accepted"
                  ? theme.success
                  : existingOffer.status === "rejected"
                  ? theme.danger
                  : theme.warning
              }
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: theme.textPrimary,
                  fontFamily: theme.semiBold,
                  fontSize: theme.fontSm,
                }}
              >
                You already {existingOffer.type === "offer" ? "sent an offer" : "placed a purchase request"} for this crop
              </Text>
              <Text
                style={{
                  color: theme.textSecondary,
                  fontFamily: theme.regular,
                  fontSize: theme.fontXs,
                  marginTop: 2,
                  textTransform: "capitalize",
                }}
              >
                Status: {existingOffer.status}
              </Text>
            </View>
          </View>
        )}

        {/* Farmer card */}
        {crop.farmer && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Seller</Text>
            <Pressable
              style={styles.farmerRow}
              onPress={() => handleFarmerClick(crop.farmer!.id)}
            >
              <AppImage
                src={crop.farmer.avatar}
                style={styles.farmerAvatar}
                fallbackText={crop.farmer.name?.charAt(0) || "?"}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.farmerName}>{crop.farmer.name}</Text>
                <Text style={styles.farmerPhone}>{crop.farmer.phone}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
            </Pressable>

            <View style={{ flexDirection: "row", gap: 8, marginTop: theme.spacingMd }}>
              <Pressable
                style={styles.contactBtn}
                onPress={() => handleMsg(crop.farmer!.phone)}
              >
                <Ionicons name="chatbubble-outline" size={16} color={theme.textPrimary} />
                <Text style={styles.contactBtnText}>Message</Text>
              </Pressable>
              <Pressable
                style={styles.contactBtn}
                onPress={() => handleCall(crop.farmer!.phone)}
              >
                <Ionicons name="call-outline" size={16} color={theme.textPrimary} />
                <Text style={styles.contactBtnText}>Call</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom action bar */}
      {isOpen && (
        <View
          style={[
            styles.bottomBar,
            { paddingBottom: Math.max(theme.spacingMd, 12) },
          ]}
        >
          {hasResponded ? (
            // Disabled state
            <View
              style={[
                styles.actionBtn,
                {
                  backgroundColor: theme.bgSecondary,
                  borderWidth: 1,
                  borderColor: theme.borderColor,
                  flex: 1,
                },
              ]}
            >
              <Ionicons name="checkmark-circle" size={18} color={theme.textMuted} />
              <Text style={[styles.actionBtnText, { color: theme.textMuted }]}>
                Already {existingOffer?.type === "offer" ? "Sent Offer" : "Requested"}
              </Text>
            </View>
          ) : (
            <>
              {canSendOffer && (
                <Pressable
                  style={[styles.actionBtn, styles.offerBtn]}
                  onPress={() => openForm("offer")}
                >
                  <Ionicons name="pricetag-outline" size={18} color={theme.accentPrimary} />
                  <Text style={[styles.actionBtnText, { color: theme.accentPrimary }]}>
                    Send Offer
                  </Text>
                </Pressable>
              )}
              <Pressable
                style={[styles.actionBtn, styles.applyBtn]}
                onPress={() => openForm("purchase")}
              >
                <Ionicons name="cart-outline" size={18} color="#FFFFFF" />
                <Text style={[styles.actionBtnText, { color: "#FFFFFF" }]}>Purchase</Text>
              </Pressable>
            </>
          )}
        </View>
      )}

      {/* Modal component */}
      {formMode !== null && (
        <PurchaseOfferModal
          visible={formMode !== null}
          mode={formMode}
          cropId={crop.id}
          cropName={`${crop.crop_name} (${crop.crop_type})`}
          listedQuantity={crop.quantity}
          listedPrice={crop.expected_price}
          onClose={() => setFormMode(null)}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      )}
    </SafeAreaView>
  );
}
