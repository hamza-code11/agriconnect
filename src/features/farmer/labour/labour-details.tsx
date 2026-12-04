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

import { centralLabourJobs, toggleJobStatus } from "@/data/mockLabourJobs";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createLabourDetailsStyles } from "./labour-details.styles";

export default function LabourDetailsScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createLabourDetailsStyles(theme), [theme]);
    const { id } = useLocalSearchParams();
    const numericId = Number(id);

    const [refreshKey, setRefreshKey] = useState(0);

    const job = useMemo(
        () => centralLabourJobs.find((j) => j.id === numericId),
        [numericId, refreshKey]
    );

    if (!job) {
        return (
            <SafeAreaView style={styles.screen}>
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Job not found!</Text>
                    <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
                        <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)/my-labour-jobs" as never);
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

    const handleEditClick = () => {
        router.push(`/edit-labour-job?id=${job.id}`);
    };

    const handleStatusClick = () => {
        const isCurrentlyOpen = job.status === "Open";
        Alert.alert(
            "Change Status",
            `Do you want to ${isCurrentlyOpen ? "Close" : "Re-open"} this job request?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: isCurrentlyOpen ? "Close Job" : "Open Job",
                    onPress: () => {
                        toggleJobStatus(job.id, isCurrentlyOpen ? "Closed" : "Open");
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
                <Text style={styles.headerTitle}>Labour Request</Text>

                <View style={styles.headerSide}>
                    <Pressable onPress={handleEditClick} hitSlop={8}>
                        <Ionicons name="pencil" size={20} color={theme.textPrimary} />
                    </Pressable>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.summaryCard}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacingSm }}>
                        <Text style={{ fontFamily: theme.bold, fontSize: theme.fontLg, color: theme.textPrimary }}>Job Details</Text>
                        <Pressable
                            onPress={handleStatusClick}
                            style={[styles.statusBadge, job.status === "Open" ? styles.badgeOpen : styles.badgeClosed]}
                        >
                            <Text style={[styles.statusText, job.status === "Open" ? styles.textOpen : styles.textClosed]}>
                                {job.status}
                            </Text>
                        </Pressable>
                    </View>

                    <View style={styles.summaryRow}>
                        <Ionicons name="briefcase-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Work: <Text style={{ fontFamily: theme.bold }}>{job.workType}</Text></Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Ionicons name="people-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Workers: {job.workersRequired}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Ionicons name="calendar-outline" size={18} color={theme.accentPrimary} />
                        <Text style={styles.summaryText}>Date: {job.requiredDate}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Ionicons name="cash-outline" size={18} color={theme.accentPrimary} />
                        {/* Yahan seedha price show hoga */}
                        <Text style={styles.summaryText}>Your Offer: <Text style={{ fontFamily: theme.bold }}>PKR {job.offeredPrice}</Text></Text>
                    </View>
                </View>

                <View style={styles.offersHeader}>
                    <Text style={styles.sectionTitle}>Received Offers ({job.offers.length})</Text>
                </View>

                {job.offers.length === 0 ? (
                    <View style={styles.emptyOffers}>
                        <Text style={styles.emptyText}>No offers received yet.</Text>
                    </View>
                ) : (
                    job.offers.map((offer) => (
                        <View key={offer.id} style={styles.offerCard}>
                            <View style={styles.offerHeader}>
                                <Image source={{ uri: offer.avatar }} style={styles.avatar} />
                                <View style={styles.workerDetails}>
                                    <Text style={styles.workerName}>{offer.workerName}</Text>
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