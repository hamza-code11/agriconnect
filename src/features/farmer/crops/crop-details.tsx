import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { centralCrops, updateCentralCrop, type Crop } from "../../../data/mockCrops";
import { createCropDetailsStyles } from "./crop-details.styles";

const TABS = ["Progress", "Add Task", "Edit"];

export default function CropDetailsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailsStyles(theme), [theme]);
  
  const { id } = useLocalSearchParams();
  const numericId = Number(id);

  const [crop, setCrop] = useState<Crop | undefined>(
    centralCrops.find((c) => c.id === numericId)
  );
  
  const [activeTab, setActiveTab] = useState("Progress");

  // --- Task Form States (Update ke liye editingTaskId add kiya) ---
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // --- Edit Crop States ---
  const [editFarmName, setEditFarmName] = useState(crop?.farmName || "");
  const [editHarvestDate, setEditHarvestDate] = useState(crop?.expectedHarvest || "");
  const [editImage, setEditImage] = useState(crop?.image || "");

  if (!crop) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold }}>Crop not found!</Text>
          <Pressable onPress={() => router.back()} style={{ marginTop: 20 }}>
            <Text style={{ color: theme.accentPrimary }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)/crops" as never);
  };

  // --- Image Picker Logic ---
  const pickImage = async () => {
    // Gallery se image select karne ki permission
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setEditImage(result.assets[0].uri); // Selected image ka URI state mein save karein
    }
  };

  // --- Add / Update Task Logic ---
  const handleSaveTask = () => {
    if (!taskTitle || !taskDate) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    let updatedTasks = [...crop.tasks];

    if (editingTaskId) {
      // Update existing task
      updatedTasks = updatedTasks.map(t => 
        t.id === editingTaskId ? { ...t, title: taskTitle, date: taskDate } : t
      );
    } else {
      // Add new task
      updatedTasks.push({ id: Date.now().toString(), title: taskTitle, date: taskDate, isDone: false });
    }

    const updatedCrop = { ...crop, tasks: updatedTasks };
    setCrop(updatedCrop);
    updateCentralCrop(updatedCrop);
    
    // Reset form
    setTaskTitle("");
    setTaskDate("");
    setEditingTaskId(null);
    Alert.alert("Success", editingTaskId ? "Task updated!" : "Task added successfully!");
  };

  // Task Edit Button Click
  const handleEditTaskClick = (task: any) => {
    setTaskTitle(task.title);
    setTaskDate(task.date);
    setEditingTaskId(task.id);
  };

  // --- Edit Crop Logic ---
  const handleUpdateCrop = () => {
    const updatedCrop = { 
      ...crop, 
      farmName: editFarmName, 
      expectedHarvest: editHarvestDate,
      image: editImage 
    };
    setCrop(updatedCrop);
    updateCentralCrop(updatedCrop);
    Alert.alert("Success", "Crop details updated!");
  };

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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Top Image */}
        {crop.image ? (
          <Image source={{ uri: crop.image }} style={styles.heroImage} resizeMode="cover" />
        ) : (
          <View style={[styles.heroImage, { alignItems: "center", justifyContent: "center" }]}>
            <Ionicons name="leaf" size={60} color={theme.borderColor} />
          </View>
        )}

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <Pressable
                key={tab}
                style={[styles.tabBtn, isActive && styles.tabBtnActive]}
                onPress={() => {
                  setActiveTab(tab);
                  if (tab !== "Add Task") {
                     // Tab change hone par form reset kar dein
                     setTaskTitle("");
                     setTaskDate("");
                     setEditingTaskId(null);
                  }
                }}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* ---------------- 1. PROGRESS TAB ---------------- */}
        {activeTab === "Progress" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Crop Progress</Text>
            
            <View style={styles.progressCard}>
              <View style={styles.circleContainer}>
                <View style={styles.circleInner}>
                  <Text style={styles.circlePercent}>{crop.progress}%</Text>
                  <Text style={styles.circleStatus}>Growing</Text>
                </View>
              </View>

              <View style={styles.infoList}>
                <View style={styles.infoRow}>
                  <Ionicons name="calendar-outline" size={16} color={theme.accentPrimary} />
                  <View style={styles.infoTextGroup}>
                    <Text style={styles.infoLabel}>Sowing Date</Text>
                    <Text style={styles.infoValue}>{crop.sowingDate}</Text>
                  </View>
                </View>
                
                <View style={styles.infoRow}>
                  <Ionicons name="time-outline" size={16} color={theme.accentPrimary} />
                  <View style={styles.infoTextGroup}>
                    <Text style={styles.infoLabel}>Expected Harvest</Text>
                    <Text style={styles.infoValue}>{crop.expectedHarvest}</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Growth Stages */}
            <View>
              <Text style={styles.sectionTitle}>Growth Stages</Text>
              <View style={styles.timelineList}>
                {crop.stages.length === 0 ? (
                  <Text style={styles.infoLabel}>No stages recorded.</Text>
                ) : (
                  crop.stages.map((stage, index) => (
                    <View key={index} style={styles.timelineItem}>
                      <View style={styles.timelineLeft}>
                        {stage.isCompleted ? (
                          <Ionicons name="checkmark-circle" size={20} color={theme.accentPrimary} />
                        ) : stage.isCurrent ? (
                          <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: theme.accentPrimary, alignItems: 'center', justifyContent: 'center' }}>
                             <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.accentPrimary }} />
                          </View>
                        ) : (
                          <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: theme.borderColor }} />
                        )}
                        
                        <Text style={[styles.stageName, !stage.isCompleted && !stage.isCurrent && styles.stageNamePending]}>
                          {stage.name}
                        </Text>
                      </View>

                      <View style={styles.timelineRight}>
                         {stage.isCompleted && <Ionicons name="checkmark" size={14} color={theme.accentPrimary} />}
                         <Text style={[styles.stageDate, stage.isCurrent && { color: theme.warning, fontFamily: theme.bold }, !stage.isCompleted && !stage.isCurrent && styles.stageDatePending]}>
                           {stage.date}
                         </Text>
                      </View>
                    </View>
                  ))
                )}
              </View>
            </View>

            {/* Tasks Section */}
            <View style={{ marginTop: theme.spacingMd }}>
              <Text style={styles.sectionTitle}>Tasks</Text>
              {crop.tasks.length === 0 ? (
                <Text style={styles.infoLabel}>No tasks added yet.</Text>
              ) : (
                crop.tasks.map((t) => (
                  <View key={t.id} style={[styles.progressCard, { padding: theme.spacingMd }]}>
                    <Ionicons name={t.isDone ? "checkmark-circle" : "ellipse-outline"} size={24} color={theme.accentPrimary} />
                    <View style={styles.infoTextGroup}>
                      <Text style={styles.infoValue}>{t.title}</Text>
                      <Text style={styles.infoLabel}>{t.date}</Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        )}

        {/* ---------------- 2. ADD TASK TAB ---------------- */}
        {activeTab === "Add Task" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>{editingTaskId ? "Update Task" : "Add New Task"}</Text>
            
            <View style={styles.formGroup}>
              <Text style={styles.label}>Task Title</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  placeholder="e.g. Water the field"
                  placeholderTextColor={theme.textMuted}
                  value={taskTitle}
                  onChangeText={setTaskTitle}
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Due Date</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={theme.textMuted}
                  value={taskDate}
                  onChangeText={setTaskDate}
                />
              </View>
            </View>

            <Pressable style={styles.button} onPress={handleSaveTask}>
              <Text style={styles.buttonText}>{editingTaskId ? "Update Task" : "Add Task"}</Text>
            </Pressable>

            {/* Task List inside Add Task Tab */}
            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Existing Tasks</Text>
            {crop.tasks.length === 0 ? (
              <Text style={styles.infoLabel}>No tasks yet.</Text>
            ) : (
              crop.tasks.map((t) => (
                <View key={t.id} style={styles.progressCard}>
                  <Ionicons name={t.isDone ? "checkmark-circle" : "ellipse-outline"} size={24} color={theme.accentPrimary} />
                  <View style={styles.infoTextGroup}>
                    <Text style={styles.infoValue}>{t.title}</Text>
                    <Text style={styles.infoLabel}>{t.date}</Text>
                  </View>
                  {/* Edit Icon */}
                  <Pressable onPress={() => handleEditTaskClick(t)} hitSlop={8}>
                    <Ionicons name="pencil" size={20} color={theme.accentPrimary} />
                  </Pressable>
                </View>
              ))
            )}
          </View>
        )}

        {/* ---------------- 3. EDIT TAB ---------------- */}
        {activeTab === "Edit" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>Edit Crop Details</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Farm Name</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  value={editFarmName}
                  onChangeText={setEditFarmName}
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Expected Harvest</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.inputText}
                  value={editHarvestDate}
                  onChangeText={setEditHarvestDate}
                />
              </View>
            </View>

            {/* Image Upload Option */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Crop Photo</Text>
              <Pressable 
                style={[styles.inputContainer, { justifyContent: 'space-between' }]} 
                onPress={pickImage}
              >
                <Text style={[styles.inputText, !editImage && { color: theme.textMuted }]}>
                  {editImage ? "Image Selected" : "Tap to select image"}
                </Text>
                <Ionicons name="image-outline" size={20} color={theme.textMuted} />
              </Pressable>
              
              {/* Selected Image Preview */}
              {editImage ? (
                <Image 
                  source={{ uri: editImage }} 
                  style={{ width: "100%", height: 150, borderRadius: theme.radiusMd, marginTop: 10 }} 
                  resizeMode="cover"
                />
              ) : null}
            </View>

            <Pressable style={styles.button} onPress={handleUpdateCrop}>
              <Text style={styles.buttonText}>Save Changes</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}