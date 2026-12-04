import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react"; // 👈 useState import kiya
import {
  FlatList,
  Image,
  Linking,
  Pressable,
  Text,
  TextInput, // 👈 TextInput import kiya
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { machineryList } from "../../../data/mockMachinery";
import { createMachineryStyles } from "./machinery.styles";

export default function MachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMachineryStyles(theme), [theme]);
  
  // 👇 Search ke liye state
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const handleCall = (phone: string) => {
    const cleanPhone = phone.replace(/\s+/g, '');
    Linking.openURL(`tel:${cleanPhone}`);
  };

  const handleMsg = (phone: string) => {
    const cleanPhone = phone.replace(/\s+/g, '');
    Linking.openURL(`sms:${cleanPhone}`);
  };

  // 👇 Search Filter Logic (Name, Type, ya Location se match karega)
  const filteredMachinery = useMemo(() => {
    if (!searchQuery.trim()) return machineryList;
    
    const query = searchQuery.toLowerCase().trim();
    return machineryList.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.type.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Farm Machinery</Text>
        <View style={styles.headerSide} />
      </View>

      {/* 👇 SEARCH INPUT ADD KIYA 👇 */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, type, or location..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")} hitSlop={8}>
            <Ionicons name="close-circle" size={20} color={theme.textMuted} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filteredMachinery} // 👈 Ab filtered data use ho raha hai
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No machinery found matching "{searchQuery}"</Text>
          </View>
        )}
        renderItem={({ item }) => (
          
          <Pressable 
            style={styles.card}
            onPress={() => router.push(`/(farmer)/machinery-details?id=${item.id}` as never)}
          >
            
            {/* TOP PART: Image + Details (Horizontal) */}
            <View style={styles.cardRow}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
              </View>

              <View style={styles.detailsCol}>
                <View style={styles.topRow}>
                  <Text style={styles.machineName}>{item.name}</Text>
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeText}>{item.type}</Text>
                  </View>
                </View>

                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color={theme.textSecondary} />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>PKR {item.pricePerDay.toLocaleString()}</Text>
                  <Text style={styles.priceUnit}>/ day</Text>
                </View>
              </View>
            </View>

            {/* BOTTOM PART: Owner & Buttons */}
            <View style={styles.ownerRow}>
              <View style={styles.ownerInfo}>
                <Image source={{ uri: item.ownerAvatar }} style={styles.ownerAvatar} />
                <Text style={styles.ownerName}>{item.ownerName}</Text>
              </View>

              <View style={styles.actionBtns}>
                <Pressable 
                  style={[styles.iconBtn, !item.isAvailable && styles.iconBtnDisabled]} 
                  onPress={() => handleMsg(item.ownerPhone)}
                  disabled={!item.isAvailable}
                >
                  <Ionicons name="chatbubble-outline" size={16} color={theme.textPrimary} />
                </Pressable>
                
                <Pressable 
                  style={[styles.iconBtn, !item.isAvailable && styles.iconBtnDisabled]} 
                  onPress={() => handleCall(item.ownerPhone)}
                  disabled={!item.isAvailable}
                >
                  <Ionicons name="call-outline" size={16} color={theme.accentPrimary} />
                </Pressable>
              </View>
            </View>

          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}