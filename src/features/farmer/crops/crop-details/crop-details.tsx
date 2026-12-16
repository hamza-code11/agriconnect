import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import KeyboardScreen from "@/components/ui/keyboard-screen";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useCropNames } from "@/hooks/useCropNames";
import { useFarmerCrops } from "@/hooks/useFarmerCrops";
import { useFarmerTasks } from "@/hooks/useFarmerTasks";
import AddTaskTab from "./add-task-tab";
import { createCropDetailsStyles } from "./crop-details.styles";
import EditTab from "./edit-tab";
import ProgressTab from "./progress-tab";

const TABS = ["Progress", "Add Task", "Edit"];

export default function CropDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailsStyles(theme), [theme]);
  
  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  // Hooks
  const { crops, updateCrop, isUpdating, isLoading } = useFarmerCrops();
  const { cropNames } = useCropNames();
  const { tasks, addTask, toggleTask, deleteTask, isActionLoading } = useFarmerTasks(numericId);

  const crop = crops.find((c) => c.id === numericId);
  const [activeTab, setActiveTab] = useState("Progress");
  const [editImagePreview, setEditImagePreview] = useState<string | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/crops" as never);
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
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Crop not found!</Text>
          <Pressable onPress={handleBack} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>{crop.name}</Text>
        <View style={styles.headerSide} />
      </View>

      <KeyboardScreen contentContainerStyle={styles.scrollContent}>
        {/* Top Image */}
        <AppImage
          src={editImagePreview || crop.image}
          style={styles.heroImage}
          fallbackText=""
        />

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                style={[styles.tabBtn, isActive && styles.tabBtnActive]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Tab Content */}
        {activeTab === "Progress" && (
          <ProgressTab crop={crop} tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
        )}

        {activeTab === "Add Task" && (
          <AddTaskTab cropId={crop.id} onAddTask={addTask} isActionLoading={isActionLoading} />
        )}

        {activeTab === "Edit" && (
          <EditTab 
            crop={crop} 
            cropNames={cropNames} 
            onUpdate={updateCrop} 
            isUpdating={isUpdating} 
            setEditImagePreview={setEditImagePreview}
            onSuccess={() => setActiveTab("Progress")}
          />
        )}
      </KeyboardScreen>
    </SafeAreaView>
  );
}
