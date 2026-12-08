import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    Image,
    Linking,
    Modal,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createFarmerProfileStyles } from "./farmer-profile.styles";

// Mock Data (Quantity add ki hai)
const FARMER_DATA = {
  id: "1",
  name: "Ramesh Kumar",
  location: "Punjab",
  phone: "03001234567",
  image: "https://i.pravatar.cc/150?img=11",
  crops: [
    { id: "c1", name: "Wheat", type: "Grain", quantity: "50 qtl", price: "2,200", unit: "qtl", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop" },
    { id: "c2", name: "Rice", type: "Grain", quantity: "30 qtl", price: "2,800", unit: "qtl", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop" },
    { id: "c3", name: "Cotton", type: "Fiber", quantity: "20 qtl", price: "7,500", unit: "qtl", image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=200&auto=format&fit=crop" },
  ],
};

export default function FarmerProfileScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createFarmerProfileStyles(theme), [theme]);

  const [isOfferModalVisible, setIsOfferModalVisible] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<typeof FARMER_DATA.crops[0] | null>(null);
  const [offerPrice, setOfferPrice] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/all-farmers" as never);
  };

  const handleCall = () => Linking.openURL(`tel:${FARMER_DATA.phone}`);
  const handleMsg = () => Linking.openURL(`sms:${FARMER_DATA.phone}`);

  const handleOpenOffer = (crop: typeof FARMER_DATA.crops[0]) => {
    setSelectedCrop(crop);
    setOfferPrice("");
    setIsOfferModalVisible(true);
  };

  const handleSendOffer = () => {
    if (!offerPrice.trim()) return;
    console.log(`Offer sent: PKR ${offerPrice} for ${selectedCrop?.name}`);
    setIsOfferModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Farmer Profile</Text>
        <View style={styles.headerSide} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Top: Farmer Info Card */}
        <View style={styles.profileCard}>
          <Image source={{ uri: FARMER_DATA.image }} style={styles.avatar} />
          <View style={styles.infoCol}>
            <Text style={styles.farmerName}>{FARMER_DATA.name}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color={theme.textMuted} />
              <Text style={styles.locationText}>{FARMER_DATA.location}</Text>
            </View>
            
            {/* Bade Green Buttons */}
            <View style={styles.actionBtnsRow}>
              <Pressable style={styles.actionBtn} onPress={handleCall}>
                <Ionicons name="call" size={14} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Call</Text>
              </Pressable>
              <Pressable style={styles.actionBtn} onPress={handleMsg}>
                <Ionicons name="chatbubble" size={14} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Message</Text>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Bottom: Crops List */}
        <Text style={styles.sectionTitle}>Listed Crops</Text>

        <View style={styles.list}>
          {FARMER_DATA.crops.map((crop) => (
            <View key={crop.id} style={styles.cropCard}>
              <Image source={{ uri: crop.image }} style={styles.cropImage} resizeMode="cover" />
              
              {/* Left: Info */}
              <View style={styles.cropInfo}>
                <Text style={styles.cropName}>{crop.name}</Text>
                <Text style={styles.cropType}>{crop.type}</Text>
                <Text style={styles.quantityText}>Quantity: {crop.quantity}</Text>
              </View>

              {/* Right: Price & Button */}
              <View style={styles.rightCol}>
                <View style={styles.priceContainer}>
                  <Text style={styles.cropPrice}>PKR {crop.price}</Text>
                  <Text style={styles.cropUnit}>per {crop.unit}</Text>
                </View>
                
                <Pressable style={styles.offerBtn} onPress={() => handleOpenOffer(crop)}>
                  <Text style={styles.offerBtnText}>Send Offer</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>

      {/* Offer Modal */}
      <Modal visible={isOfferModalVisible} transparent animationType="fade" onRequestClose={() => setIsOfferModalVisible(false)}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center", padding: theme.spacingMd }}>
          <View style={{ width: "100%", backgroundColor: theme.bgCard, borderRadius: theme.radiusXl, padding: theme.spacingLg, alignItems: "center" }}>
            <Text style={{ color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontLg, marginBottom: 4 }}>Send Your Offer</Text>
            <Text style={{ color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontSm, marginBottom: theme.spacingLg, textAlign: "center" }}>
              Enter your price for {selectedCrop?.name}
            </Text>
            <TextInput
              style={{ width: "100%", backgroundColor: theme.bgInput, borderRadius: theme.radiusMd, padding: theme.spacingMd, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center", borderWidth: 1, borderColor: theme.borderColor, marginBottom: theme.spacingLg }}
              placeholder="e.g. 2000"
              placeholderTextColor={theme.textMuted}
              keyboardType="numeric"
              value={offerPrice}
              onChangeText={setOfferPrice}
            />
            <View style={{ flexDirection: "row", gap: theme.spacingMd, width: "100%" }}>
              <Pressable style={{ flex: 1, paddingVertical: theme.spacingSm, backgroundColor: theme.bgSecondary, borderRadius: theme.radiusMd, alignItems: "center" }} onPress={() => setIsOfferModalVisible(false)}>
                <Text style={{ color: theme.textPrimary, fontFamily: theme.semiBold }}>Cancel</Text>
              </Pressable>
              <Pressable style={{ flex: 1, paddingVertical: theme.spacingSm, backgroundColor: theme.accentPrimary, borderRadius: theme.radiusMd, alignItems: "center" }} onPress={handleSendOffer}>
                <Text style={{ color: "#FFFFFF", fontFamily: theme.bold }}>Submit</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}


