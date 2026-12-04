import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createHireLabourStyles } from "./hire-labour.styles";
import { addLabourJob } from "@/data/mockLabourJobs";

export default function HireLabourScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createHireLabourStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    // Form States
    const [workType, setWorkType] = useState("");
    const [workersRequired, setWorkersRequired] = useState("");
    const [requiredDate, setRequiredDate] = useState("");
    const [offeredPrice, setOfferedPrice] = useState("");

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    const handlePostRequest = () => {
        // Price bhi required hai ab
        if (!workType || !workersRequired || !requiredDate || !offeredPrice) {
            alert("Please fill all required fields including Price");
            return;
        }

        addLabourJob({
            id: Date.now(),
            workType,
            workersRequired: parseInt(workersRequired) || 1,
            requiredDate,
            offeredPrice: offeredPrice, // Direct value pass hogi
            status: "Open",
            postedOn: "Just Now",
            offers: [],
        });

        alert("Labour request posted successfully!");
        router.back();
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Hire Labour</Text>
                <View style={styles.headerSide} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Top Illustration Area */}
                <View style={styles.topArea}>
                    <View style={{
                        width: 120, height: 120,
                        backgroundColor: theme.accentUltraLight,
                        borderRadius: 60,
                        alignItems: "center", justifyContent: "center",
                        marginBottom: theme.spacingMd
                    }}>
                        <Ionicons name="people" size={60} color={theme.accentPrimary} />
                    </View>

                    <Text style={styles.title}>Create Labour Request</Text>
                    <Text style={styles.subtitle}>
                        Post your work details and receive offers from labourers.
                    </Text>
                </View>

                {/* Work Type */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Work Type</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            placeholder="e.g. Weeding, Harvesting"
                            placeholderTextColor={theme.textMuted}
                            value={workType}
                            onChangeText={setWorkType}
                        />
                    </View>
                </View>

                {/* Workers Required */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Workers Required</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            placeholder="e.g. 5"
                            placeholderTextColor={theme.textMuted}
                            keyboardType="numeric"
                            value={workersRequired}
                            onChangeText={setWorkersRequired}
                        />
                    </View>
                </View>

                {/* Required Date */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Required Date</Text>
                    <TouchableOpacity style={styles.inputContainer} activeOpacity={0.7}>
                        <Text
                            style={[
                                styles.inputText,
                                !requiredDate && styles.inputPlaceholder,
                            ]}
                        >
                            {requiredDate || "Select date"}
                        </Text>
                        <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
                    </TouchableOpacity>
                </View>

                {/* Offered Price (Required Now) */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Offered Price</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
                            placeholder="e.g. 2,000"
                            placeholderTextColor={theme.textMuted}
                            keyboardType="numeric"
                            value={offeredPrice}
                            onChangeText={setOfferedPrice}
                        />
                        <Text style={{ color: theme.textMuted, fontFamily: theme.medium }}>
                            PKR
                        </Text>
                    </View>
                </View>

            </ScrollView>

            {/* Sticky Footer Button */}
            <View
                style={[
                    styles.footer,
                    { paddingBottom: Math.max(insets.bottom, theme.spacingMd) },
                ]}
            >
                <Pressable
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                    onPress={handlePostRequest}
                >
                    <Text style={styles.buttonText}>Post Request</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}