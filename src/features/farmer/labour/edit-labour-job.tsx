import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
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
import { createHireLabourStyles } from "./hire-labour.styles"; // Same styles use kar rahe hain
import { centralLabourJobs, updateLabourJob } from "@/data/mockLabourJobs";

export default function EditLabourJobScreen() {
    const theme = useAppTheme();
    // Reusing HireLabour styles for consistency
    const styles = useMemo(() => createHireLabourStyles(theme), [theme]);
    const insets = useSafeAreaInsets();

    const { id } = useLocalSearchParams();
    const numericId = Number(id);

    // Job find karein
    const job = useMemo(() => centralLabourJobs.find((j) => j.id === numericId), [numericId]);

    // Agar job na mile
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

    // Form States (Purane data se pre-filled)
    const [workType, setWorkType] = useState(job.workType);
    const [workersRequired, setWorkersRequired] = useState(job.workersRequired.toString());
    const [requiredDate, setRequiredDate] = useState(job.requiredDate);
    const [offeredPrice, setOfferedPrice] = useState(job.offeredPrice);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)/my-labour-jobs" as never);
    };

    const handleSave = () => {
        if (!workType || !workersRequired || !requiredDate || !offeredPrice) {
            alert("Please fill all fields");
            return;
        }

        const updatedJob = {
            ...job,
            workType,
            workersRequired: parseInt(workersRequired) || 1,
            requiredDate,
            offeredPrice,
        };

        updateLabourJob(updatedJob);
        alert("Job updated successfully!");
        router.back(); // Wapas details par
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
                </Pressable>
                <Text style={styles.headerTitle}>Edit Job</Text>
                <View style={styles.headerSide} />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Work Type */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Work Type</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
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
                        <Text style={styles.inputText}>
                            {requiredDate || "Select date"}
                        </Text>
                        <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
                    </TouchableOpacity>
                </View>

                {/* Offered Price */}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>Offered Price</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.inputText}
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

            {/* Footer Button */}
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
                    onPress={handleSave}
                >
                    <Text style={styles.buttonText}>Save Changes</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}
