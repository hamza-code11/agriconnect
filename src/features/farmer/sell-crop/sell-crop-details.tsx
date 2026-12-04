// src/features/farmer/sell-crop/sell-crop-details.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
    Alert,
    Image,
    Linking,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { centralSellCrops, toggleSellCropStatus } from "@/data/mockSellCrops";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createSellCropDetailsStyles } from "./sell-crop-details.styles";

export default function SellCropDetailsScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createSellCropDetailsStyles(theme), [theme]);
    const { id } = useLocalSearchParams();
    const numericId = Number(id);

    const [refreshKey, setRefreshKey] = useState(0);

    const crop = useMemo(
        () => centralSellCrops.find((c) => c.id === numericId),
        [numericId, refreshKey]
    );

    if (!crop) {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Listing not found!</Text>
                    <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
                        <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)/my-sell-crops" as never);
    };

    const handleMsgNow = (phone: string) => {
        const cleanPhone = phone.replace(/\s+/g, '');
        Linking.openURL(`sms:${cleanPhone}`).catch(() => {
            Alert.alert("Error", "Could not open messaging app");
        });
    };

    const handleCall = (phone: string) => {
        const cleanPhone = phone.replace(/\s+/g, '');
        Linking.openURL(`tel:${cleanPhone}`).catch(() => {
            Alert.alert("Error", "Could not open phone dialer");
        });
    };

    const handleStatusClick = () => {
        const isCurrentlyOpen = crop.status === "Open";
        Alert.alert(
            "Change Status",
            `Do you want to ${isCurrentlyOpen ? "Close" : "Re-open"} this listing?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: isCurrentlyOpen ? "Close Listing" : "Open Listing",
                    onPress: () => {
                        toggleSellCropStatus(crop.id, isCurrentlyOpen ? "Closed" : "Open");
                        setRefreshKey((k) => k + 1);
                    }
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Crop Listing</Text>
                
                {/* 👇 EDIT ICON ADD KIYA YAHAN 👇 */}
                <Pressable 
                    style={styles.headerSide} 
                    onPress={() => router.push(`/edit-sell-crop?id=${crop.id}`)}
                    hitSlop={8}
                >
                    <Ionicons name="pencil" size={20} color={theme.textPrimary} />
                </Pressable>

            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.summaryCard}>
                    
                    {/* HERO IMAGE */}
                    <View style={styles.imageContainer}>
                        <Image 
                            source={{ uri: crop.image }} 
                            style={styles.cropImage} 
                            resizeMode="cover" 
                        />
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacingSm }}>
                        <Text style={{ fontFamily: theme.bold, fontSize: theme.fontLg, color: theme.textPrimary }}>Crop Details</Text>
                        <Pressable
                            onPress={handleStatusClick}
                            style={[styles.statusBadge, crop.status === "Open" ? styles.badgeOpen : styles.badgeClosed]}
                        >
                            <Text style={[styles.statusText, crop.status === "Open" ? styles.textOpen : styles.textClosed]}>
                                {crop.status}
                            </Text>
                        </Pressable>
                    </View>

                    <View style={styles.summaryRow}>
                        <Ionicons name="leaf-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Crop: <Text style={{ fontFamily: theme.bold }}>{crop.cropName} ({crop.cropType})</Text></Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Ionicons name="scale-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Quantity: {crop.quantity}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Ionicons name="cash-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Expected: <Text style={{ fontFamily: theme.bold }}>PKR {crop.expectedPrice} / Maund</Text></Text>
                    </View>
                </View>

                <View style={styles.offersHeader}>
                    <Text style={styles.sectionTitle}>Received Offers ({crop.offers.length})</Text>
                </View>

                {crop.offers.length === 0 ? (
                    <View style={styles.emptyOffers}>
                        <Text style={styles.emptyText}>No offers received yet.</Text>
                    </View>
                ) : (
                    crop.offers.map((offer) => (
                        <View key={offer.id} style={styles.offerCard}>
                            <View style={styles.offerHeader}>
                                <Image source={{ uri: offer.avatar }} style={styles.avatar} />
                                <View style={styles.buyerDetails}>
                                    <Text style={styles.buyerName}>{offer.buyerName}</Text>
                                    <Text style={styles.phoneText}>{offer.phone}</Text>
                                </View>
                                <Text style={styles.priceText}>PKR {offer.price}</Text>
                            </View>

                            <View style={styles.btnRow}>
                                <Pressable style={styles.msgBtn} onPress={() => handleMsgNow(offer.phone)}>
                                    <Ionicons name="chatbubble-outline" size={16} color={theme.textPrimary} />
                                    <Text style={styles.msgBtnText}>Msg Now</Text>
                                </Pressable>

                                <Pressable style={styles.acceptBtn} onPress={() => handleCall(offer.phone)}>
                                    <Ionicons name="call-outline" size={16} color={theme.textOnImage} />
                                    <Text style={styles.acceptBtnText}>Call</Text>
                                </Pressable>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
