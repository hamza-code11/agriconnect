// src/features/farmer/sell-crop/sell-crop-details.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useSellCrop, useSellCropOffers, useSellCrops } from "@/hooks/useSellCrops";
import { createSellCropDetailsStyles } from "./sell-crop-details.styles";

export default function SellCropDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createSellCropDetailsStyles(theme), [theme]);
  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  const { crop, isLoading, refetch } = useSellCrop(numericId);
  const { updateCrop, isUpdating: isUpdatingCrop } = useSellCrops();
  const {
    offers,
    isLoading: isLoadingOffers,
    updateStatus,
    isUpdating,
  } = useSellCropOffers(numericId);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/my-sell-crops" as never);
  };

  const handleCall = (phone: string) => {
    if (!phone) return;
    Linking.openURL(`tel:${phone.replace(/\s+/g, "")}`);
  };

  const handleMsg = (phone: string) => {
    if (!phone) return;
    Linking.openURL(`sms:${phone.replace(/\s+/g, "")}`);
  };

  const handleStatusClick = () => {
    if (!crop) return;
    const isOpen = crop.status === "open";

    Alert.alert(
      "Change Status",
      `Do you want to ${isOpen ? "Close" : "Re-open"} this listing?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: isOpen ? "Close Listing" : "Open Listing",
          onPress: async () => {
            try {
              await updateCrop({
                id: crop.id,
                data: { status: isOpen ? "closed" : "open" },
              });
              refetch();
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleToggleNegotiable = async () => {
    if (!crop) return;
    try {
      await updateCrop({
        id: crop.id,
        data: { negotiable: !crop.negotiable },
      });
      refetch();
    } catch (e) {}
  };

  const handleAcceptOffer = (offerId: number, buyerName: string) => {
    Alert.alert(
      "Accept Order?",
      `Accept ${buyerName}'s order? Other pending orders will be rejected and crop will be marked as SOLD.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Accept",
          onPress: async () => {
            try {
              await updateStatus({ id: offerId, status: "accepted" });
            } catch (e) {}
          },
        },
      ]
    );
  };

  const handleRejectOffer = (offerId: number, buyerName: string) => {
    Alert.alert(
      "Reject Order?",
      `Reject ${buyerName}'s order?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reject",
          style: "destructive",
          onPress: async () => {
            try {
              await updateStatus({ id: offerId, status: "rejected" });
            } catch (e) {}
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (!crop) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Listing not found!</Text>
          <Pressable onPress={handleBack} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOpen = crop.status === "open";
  const isSold = crop.status === "sold";

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Crop Listing</Text>
        <Pressable
          style={styles.headerSide}
          onPress={() => router.push(`/(farmer)/edit-sell-crop?id=${crop.id}` as never)}
          hitSlop={8}
        >
          <Ionicons name="pencil" size={20} color={theme.textPrimary} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.imageContainer}>
            <AppImage
              src={crop.image}
              style={styles.cropImage}
              fallbackText={crop.crop_name?.charAt(0) || "?"}
            />
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: theme.spacingSm,
            }}
          >
            <Text
              style={{
                fontFamily: theme.bold,
                fontSize: theme.fontLg,
                color: theme.textPrimary,
              }}
            >
              Crop Details
            </Text>
            <Pressable
              onPress={handleStatusClick}
              style={[
                styles.statusBadge,
                isOpen
                  ? styles.badgeOpen
                  : isSold
                  ? styles.badgeSold
                  : styles.badgeClosed,
              ]}
              disabled={isSold}
            >
              <Text
                style={[
                  styles.statusText,
                  isOpen
                    ? styles.textOpen
                    : isSold
                    ? styles.textSold
                    : styles.textClosed,
                ]}
              >
                {isOpen ? "Open" : isSold ? "Sold" : "Closed"}
              </Text>
            </Pressable>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="leaf-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Crop:{" "}
              <Text style={{ fontFamily: theme.bold }}>
                {crop.crop_name} ({crop.crop_type})
              </Text>
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="scale-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>Quantity: {crop.quantity}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Ionicons name="cash-outline" size={18} color={theme.accentPrimary} />
            <Text style={styles.summaryText}>
              Expected:{" "}
              <Text style={{ fontFamily: theme.bold }}>
                PKR {Number(crop.expected_price).toLocaleString()} / Maund
              </Text>
            </Text>
          </View>

          {/* Negotiable Toggle */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: theme.spacingMd,
              padding: theme.spacingSm,
              borderRadius: theme.radiusMd,
              backgroundColor: theme.bgSecondary,
              borderWidth: 1,
              borderColor: theme.borderColor,
            }}
          >
            <View style={{ flex: 1, paddingRight: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <Ionicons
                  name={crop.negotiable ? "pricetags-outline" : "pricetag-outline"}
                  size={16}
                  color={crop.negotiable ? theme.success : theme.textMuted}
                />
                <Text
                  style={{
                    color: theme.textPrimary,
                    fontFamily: theme.semiBold,
                    fontSize: theme.fontMd,
                  }}
                >
                  Allow Negotiation
                </Text>
              </View>
              <Text
                style={{
                  color: theme.textSecondary,
                  fontFamily: theme.regular,
                  fontSize: theme.fontXs,
                  marginTop: 2,
                }}
              >
                {crop.negotiable
                  ? "Buyers can send custom price offers"
                  : "Buyers can only buy at the listed price"}
              </Text>
            </View>

            <Pressable
              onPress={handleToggleNegotiable}
              disabled={isUpdatingCrop || isSold}
              style={{
                width: 46,
                height: 28,
                borderRadius: 14,
                justifyContent: "center",
                backgroundColor: crop.negotiable
                  ? theme.accentPrimary
                  : theme.borderColor,
                opacity: isUpdatingCrop || isSold ? 0.5 : 1,
              }}
            >
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: "#FFF",
                  marginLeft: crop.negotiable ? 22 : 3,
                }}
              />
            </Pressable>
          </View>
        </View>

        {/* Orders Header */}
        <View style={styles.offersHeader}>
          <Text style={styles.sectionTitle}>
            Received Orders ({offers.length})
          </Text>
        </View>

        {isLoadingOffers ? (
          <View style={{ alignItems: "center", paddingVertical: 30 }}>
            <ActivityIndicator color={theme.accentPrimary} />
          </View>
        ) : offers.length === 0 ? (
          <View style={styles.emptyOffers}>
            <Ionicons name="cart-outline" size={40} color={theme.textMuted} />
            <Text style={styles.emptyText}>No orders received yet.</Text>
          </View>
        ) : (
          offers.map((offer: any) => {
            const isPurchase = offer.type === "purchase";
            return (
              <View key={offer.id} style={styles.offerCard}>
                {/* Buyer Info + Type Badge */}
                <View style={styles.offerHeader}>
                  <AppImage
                    src={offer.buyer?.avatar}
                    style={styles.avatar}
                    fallbackText={offer.buyer?.name?.charAt(0) || "?"}
                  />
                  <View style={styles.buyerDetails}>
                    <Text style={styles.buyerName}>{offer.buyer?.name}</Text>
                    <Text style={styles.phoneText}>{offer.buyer?.phone}</Text>
                  </View>
                  {/* Type badge */}
                  <View
                    style={{
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      borderRadius: theme.radiusFull,
                      backgroundColor: isPurchase
                        ? theme.accentUltraLight
                        : theme.warning + "20",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 10,
                        fontFamily: theme.bold,
                        textTransform: "uppercase",
                        color: isPurchase ? theme.accentPrimary : theme.warning,
                      }}
                    >
                      {isPurchase ? "Purchase" : "Offer"}
                    </Text>
                  </View>
                </View>

                {/* Requested Quantity + Price */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: theme.spacingSm,
                    paddingVertical: theme.spacingSm,
                    paddingHorizontal: theme.spacingSm,
                    borderRadius: theme.radiusMd,
                    backgroundColor: theme.bgSecondary,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>
                      REQUESTED QUANTITY
                    </Text>
                    <Text
                      style={{
                        color: theme.textPrimary,
                        fontFamily: theme.bold,
                        fontSize: theme.fontMd,
                        marginTop: 2,
                      }}
                    >
                      {offer.requested_quantity || "N/A"}
                    </Text>
                  </View>
                  <View style={{ alignItems: "flex-end" }}>
                    <Text style={{ fontSize: 10, color: theme.textMuted, fontFamily: theme.medium }}>
                      {isPurchase ? "LISTED PRICE" : "OFFERED PRICE"}
                    </Text>
                    <Text
                      style={{
                        color: theme.accentPrimary,
                        fontFamily: theme.extraBold,
                        fontSize: theme.fontLg,
                        marginTop: 2,
                      }}
                    >
                      PKR {Number(offer.offered_price).toLocaleString()}
                    </Text>
                  </View>
                </View>

                {/* Offer Message */}
                {offer.message && (
                  <Text
                    style={{
                      color: theme.textSecondary,
                      fontSize: 12,
                      fontStyle: "italic",
                      marginTop: 6,
                    }}
                  >
                    "{offer.message}"
                  </Text>
                )}

                {/* Offer Time */}
                <Text style={{ color: theme.textMuted, fontSize: 11, marginTop: 6 }}>
                  {offer.created_at}
                </Text>

                {/* Status / Action Buttons */}
                {offer.status === "pending" ? (
                  <>
                    {/* Contact Row */}
                    <View style={styles.btnRow}>
                      <Pressable
                        style={styles.msgBtn}
                        onPress={() => handleMsg(offer.buyer?.phone)}
                      >
                        <Ionicons name="chatbubble-outline" size={16} color={theme.textPrimary} />
                        <Text style={styles.msgBtnText}>Message</Text>
                      </Pressable>
                      <Pressable
                        style={styles.msgBtn}
                        onPress={() => handleCall(offer.buyer?.phone)}
                      >
                        <Ionicons name="call-outline" size={16} color={theme.textPrimary} />
                        <Text style={styles.msgBtnText}>Call</Text>
                      </Pressable>
                    </View>

                    {/* Accept / Reject */}
                    <View style={{ flexDirection: "row", gap: 8, marginTop: 8 }}>
                      <Pressable
                        style={{
                          flex: 1,
                          paddingVertical: 10,
                          borderRadius: theme.radiusMd,
                          backgroundColor: theme.bgSecondary,
                          alignItems: "center",
                        }}
                        onPress={() => handleRejectOffer(offer.id, offer.buyer?.name || "buyer")}
                        disabled={isUpdating}
                      >
                        <Text style={{ color: theme.danger, fontFamily: theme.bold, fontSize: theme.fontSm }}>
                          Reject
                        </Text>
                      </Pressable>
                      <Pressable
                        style={{
                          flex: 1,
                          paddingVertical: 10,
                          borderRadius: theme.radiusMd,
                          backgroundColor: theme.accentPrimary,
                          alignItems: "center",
                        }}
                        onPress={() => handleAcceptOffer(offer.id, offer.buyer?.name || "buyer")}
                        disabled={isUpdating}
                      >
                        <Text style={{ color: "#FFFFFF", fontFamily: theme.bold, fontSize: theme.fontSm }}>
                          Accept Order
                        </Text>
                      </Pressable>
                    </View>
                  </>
                ) : (
                  <View
                    style={{
                      marginTop: 10,
                      padding: theme.spacingSm,
                      borderRadius: theme.radiusMd,
                      backgroundColor:
                        offer.status === "accepted" ? theme.successLight : theme.dangerLight,
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        color: offer.status === "accepted" ? theme.success : theme.danger,
                        fontFamily: theme.bold,
                        fontSize: theme.fontXs,
                        textTransform: "uppercase",
                      }}
                    >
                      {offer.status}
                    </Text>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}