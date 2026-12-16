import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import * as ImagePicker from 'expo-image-picker';
import { useMemo, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, Platform, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createCropDetailsStyles } from "./crop-details.styles";

export default function EditTab({ crop, cropNames, onUpdate, isUpdating, setEditImagePreview, onSuccess }: any) {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropDetailsStyles(theme), [theme]);

  const [name, setName] = useState(crop.name || "");
  const [cropType, setCropType] = useState(crop.crop_type || "");
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const [harvestDate, setHarvestDate] = useState(crop.expected_harvest_date ? crop.expected_harvest_date.split('T')[0] : "");
  const [showHarvestPicker, setShowHarvestPicker] = useState(false);

  const [imageFile, setImageFile] = useState<any>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [4, 3], quality: 0.7 });
    if (!result.canceled) {
      setImageFile(result.assets[0]); 
      setImagePreview(result.assets[0].uri); 
      setEditImagePreview(result.assets[0].uri); // Sync with main hero image
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !cropType.trim()) return Alert.alert("Error", "Name and Crop Type are required.");
    
    const matched = cropNames.find((c: any) => c.name.toLowerCase() === cropType.trim().toLowerCase());
    if (!matched) return Alert.alert("Invalid Crop", `"${cropType}" is not registered.`);

    try {
      await onUpdate({
        id: crop.id,
        data: { name, crop_type: matched.name, expected_harvest_date: harvestDate || null, image: imageFile }
      });
      onSuccess();
    } catch (e) {}
  };

  const filteredCrops = cropType.trim() ? cropNames.filter((c: any) => c.name.toLowerCase().includes(cropType.toLowerCase())) : [];

  return (
    <View style={styles.content}>
      <Text style={styles.sectionTitle}>Edit Crop Details</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Name</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.inputText} value={name} onChangeText={setName} />
        </View>
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Crop Type</Text>
        <View style={styles.inputContainer}>
          <TextInput style={styles.inputText} value={cropType} onChangeText={(t) => { setCropType(t); setShowSuggestions(true); }} />
        </View>
        {showSuggestions && filteredCrops.length > 0 && (
          <View style={{ marginTop: 4, backgroundColor: theme.bgCard, borderWidth: 1, borderColor: theme.borderColor, borderRadius: theme.radiusMd, maxHeight: 200, zIndex: 10 }}>
            <FlatList data={filteredCrops} keyExtractor={(i: any) => i.id.toString()} renderItem={({ item }: any) => (
              <Pressable style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: theme.borderLight }} onPress={() => { setCropType(item.name); setShowSuggestions(false); }}>
                <Text style={{ color: theme.textPrimary }}>{item.name}</Text>
              </Pressable>
            )} />
          </View>
        )}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Expected Harvest Date</Text>
        <TouchableOpacity style={styles.inputContainer} onPress={() => setShowHarvestPicker(true)}>
          <Text style={[styles.inputText, !harvestDate && { color: theme.textMuted }]}>{harvestDate || "Select Date"}</Text>
          <Ionicons name="calendar-outline" size={20} color={theme.textMuted} />
        </TouchableOpacity>
        {showHarvestPicker && (
          <DateTimePicker
            value={harvestDate ? new Date(harvestDate) : new Date()}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(e, date) => { setShowHarvestPicker(Platform.OS === "ios"); if (date) setHarvestDate(date.toISOString().split('T')[0]); }}
          />
        )}
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Crop Photo</Text>
        <Pressable style={[styles.inputContainer, { justifyContent: 'space-between' }]} onPress={pickImage}>
          <Text style={[styles.inputText, !imagePreview && { color: theme.textMuted }]}>{imagePreview ? "New Image Selected" : "Tap to change"}</Text>
          <Ionicons name="image-outline" size={20} color={theme.textMuted} />
        </Pressable>
        {imagePreview && <Image source={{ uri: imagePreview }} style={{ width: "100%", height: 150, borderRadius: theme.radiusMd, marginTop: 10 }} />}
      </View>

      <Pressable style={[styles.button, isUpdating && { opacity: 0.7 }]} onPress={handleSave} disabled={isUpdating}>
        {isUpdating ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Save Changes</Text>}
      </Pressable>
    </View>
  );
}

