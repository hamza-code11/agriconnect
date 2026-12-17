// src/features/buyer/crops/purchase-offer-modal.tsx
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAppTheme } from "@/hooks/use-app-theme";
import type { CreateBuyerOfferPayload } from "@/types/sell-crop";

type FormMode = "purchase" | "offer";

type Props = {
  visible: boolean;
  mode: FormMode;
  cropId: number;
  cropName: string;
  listedQuantity: string;
  listedPrice: string;
  onClose: () => void;
  onSubmit: (payload: CreateBuyerOfferPayload) => Promise<void>;
  isSubmitting: boolean;
};

export default function PurchaseOfferModal({
  visible,
  mode,
  cropId,
  cropName,
  listedQuantity,
  listedPrice,
  onClose,
  onSubmit,
  isSubmitting,
}: Props) {
  const theme = useAppTheme();

  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  // Reset form when modal opens/mode changes
  useEffect(() => {
    if (visible) {
      setQuantity("");
      setPrice("");
      setMessage("");
    }
  }, [visible, mode]);

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  const handleSubmit = async () => {
    // Price validate karo sirf offer mode mein aur agar user ne price daali ho
    if (mode === "offer" && price.trim()) {
      const numericPrice = Number(price);
      if (isNaN(numericPrice) || numericPrice < 1) {
        Alert.alert("Error", "Please enter a valid price, or leave it empty.");
        return;
      }
    }

    const payload: CreateBuyerOfferPayload = {
      sell_crop_id: cropId,
      type: mode,
      // Quantity optional — agar empty hai toh fallback "Full quantity"
      requested_quantity: quantity.trim() || "Full quantity",
      ...(mode === "offer" && price.trim() && { offered_price: Number(price) }),
      ...(message.trim() && { message: message.trim() }),
    };

    await onSubmit(payload);
  };

  const isOffer = mode === "offer";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          alignItems: "center",
          padding: theme.spacingMd,
        }}
      >
        <View
          style={{
            width: "100%",
            backgroundColor: theme.bgCard,
            borderRadius: theme.radiusXl,
            padding: theme.spacingLg,
          }}
        >
          {/* Header */}
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
            <Text
              style={{
                color: theme.textPrimary,
                fontFamily: theme.bold,
                fontSize: theme.fontLg,
              }}
            >
              {isOffer ? "Send Offer" : "Purchase Request"}
            </Text>
            <Pressable onPress={handleClose} hitSlop={8} disabled={isSubmitting}>
              <Ionicons name="close-circle" size={26} color={theme.textMuted} />
            </Pressable>
          </View>

          <Text
            style={{
              color: theme.textSecondary,
              fontFamily: theme.regular,
              fontSize: theme.fontSm,
              marginBottom: theme.spacingMd,
            }}
          >
            {cropName} · Listed: {listedQuantity} · PKR {Number(listedPrice).toLocaleString()}
          </Text>

          {/* Quantity (optional) */}
          <Text
            style={{
              color: theme.textPrimary,
              fontFamily: theme.semiBold,
              fontSize: theme.fontSm,
              marginBottom: 6,
            }}
          >
            Quantity Needed <Text style={{ color: theme.textMuted, fontFamily: theme.regular }}>(optional)</Text>
          </Text>
          <TextInput
            style={{
              backgroundColor: theme.bgInput,
              borderRadius: theme.radiusMd,
              padding: theme.spacingSm,
              color: theme.textPrimary,
              fontFamily: theme.regular,
              borderWidth: 1,
              borderColor: theme.borderColor,
              marginBottom: theme.spacingMd,
            }}
            placeholder={`Leave empty for full (${listedQuantity})`}
            placeholderTextColor={theme.textMuted}
            value={quantity}
            onChangeText={setQuantity}
            editable={!isSubmitting}
          />

          {/* Price (only for offer, optional) */}
          {isOffer && (
            <>
              <Text
                style={{
                  color: theme.textPrimary,
                  fontFamily: theme.semiBold,
                  fontSize: theme.fontSm,
                  marginBottom: 6,
                }}
              >
                Your Price (PKR) <Text style={{ color: theme.textMuted, fontFamily: theme.regular }}>(optional)</Text>
              </Text>
              <TextInput
                style={{
                  backgroundColor: theme.bgInput,
                  borderRadius: theme.radiusMd,
                  padding: theme.spacingSm,
                  color: theme.textPrimary,
                  fontFamily: theme.bold,
                  fontSize: theme.fontLg,
                  textAlign: "center",
                  borderWidth: 1,
                  borderColor: theme.borderColor,
                  marginBottom: theme.spacingMd,
                }}
                placeholder={`e.g. ${Math.round(Number(listedPrice) * 0.9)}`}
                placeholderTextColor={theme.textMuted}
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
                editable={!isSubmitting}
              />
              <Text
                style={{
                  color: theme.textMuted,
                  fontFamily: theme.regular,
                  fontSize: 11,
                  marginTop: -8,
                  marginBottom: theme.spacingMd,
                }}
              >
                Leave empty to use listed price
              </Text>
            </>
          )}

          {/* Message (optional) */}
          <Text
            style={{
              color: theme.textPrimary,
              fontFamily: theme.semiBold,
              fontSize: theme.fontSm,
              marginBottom: 6,
            }}
          >
            Message <Text style={{ color: theme.textMuted, fontFamily: theme.regular }}>(optional)</Text>
          </Text>
          <TextInput
            style={{
              backgroundColor: theme.bgInput,
              borderRadius: theme.radiusMd,
              padding: theme.spacingSm,
              color: theme.textPrimary,
              fontFamily: theme.regular,
              borderWidth: 1,
              borderColor: theme.borderColor,
              minHeight: 70,
              marginBottom: theme.spacingLg,
            }}
            placeholder="Any note for the farmer..."
            placeholderTextColor={theme.textMuted}
            value={message}
            onChangeText={setMessage}
            multiline
            editable={!isSubmitting}
          />

          {/* Buttons */}
          <View style={{ flexDirection: "row", gap: theme.spacingSm }}>
            <Pressable
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: theme.radiusMd,
                backgroundColor: theme.bgSecondary,
                alignItems: "center",
              }}
              onPress={handleClose}
              disabled={isSubmitting}
            >
              <Text style={{ color: theme.textPrimary, fontFamily: theme.semiBold }}>
                Cancel
              </Text>
            </Pressable>
            <Pressable
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: theme.radiusMd,
                backgroundColor: theme.accentPrimary,
                alignItems: "center",
                opacity: isSubmitting ? 0.7 : 1,
              }}
              onPress={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={{ color: "#FFFFFF", fontFamily: theme.bold }}>
                  {isOffer ? "Send Offer" : "Send Request"}
                </Text>
              )}
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
