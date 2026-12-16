import { Ionicons } from "@expo/vector-icons";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  visible: boolean;
  onClose: () => void;
  labour: {
    name: string;
    phone: string;
    avatar: string | null;
  } | null;
  profile: {
    location: string | null;
    about: string | null;
    skills: string[];
    work_start_time: string | null;
    work_end_time: string | null;
    price_amount: string | null;
    price_type: "per_day" | "per_hour" | null;
  } | null;
};

export default function LabourProfileModal({ visible, onClose, labour, profile }: Props) {
  const theme = useAppTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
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
            maxHeight: "80%",
            backgroundColor: theme.bgCard,
            borderRadius: theme.radiusXl,
            padding: theme.spacingLg,
            gap: theme.spacingMd,
          }}
        >
          {/* Header */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: theme.spacingSm }}>
            <AppImage
              src={labour?.avatar}
              style={{ width: 56, height: 56, borderRadius: 28 }}
              fallbackText={labour?.name?.charAt(0) || "?"}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: theme.bold, fontSize: theme.fontLg, color: theme.textPrimary }}>
                {labour?.name || "Unknown"}
              </Text>
              <Text style={{ fontFamily: theme.regular, fontSize: theme.fontSm, color: theme.textSecondary }}>
                {labour?.phone || "N/A"}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <Ionicons name="close-circle" size={28} color={theme.textMuted} />
            </Pressable>
          </View>

          {/* Body */}
          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 400 }}>
            {profile ? (
              <>
                {/* Location */}
                {profile.location && (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12 }}>
                    <Ionicons name="location-outline" size={18} color={theme.accentPrimary} />
                    <Text style={{ color: theme.textPrimary, fontFamily: theme.medium, fontSize: theme.fontSm }}>
                      {profile.location}
                    </Text>
                  </View>
                )}

                {/* About */}
                {profile.about && (
                  <View style={{ marginBottom: 12 }}>
                    <Text style={{ color: theme.textMuted, fontFamily: theme.semiBold, fontSize: 11, marginBottom: 4 }}>
                      ABOUT
                    </Text>
                    <Text style={{ color: theme.textPrimary, fontFamily: theme.regular, fontSize: theme.fontSm, lineHeight: 20 }}>
                      {profile.about}
                    </Text>
                  </View>
                )}

                {/* Skills */}
                {profile.skills?.length > 0 && (
                  <View style={{ marginBottom: 12 }}>
                    <Text style={{ color: theme.textMuted, fontFamily: theme.semiBold, fontSize: 11, marginBottom: 6 }}>
                      SKILLS
                    </Text>
                    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
                      {profile.skills.map((skill) => (
                        <View
                          key={skill}
                          style={{
                            paddingHorizontal: 10,
                            paddingVertical: 5,
                            backgroundColor: theme.accentUltraLight,
                            borderRadius: theme.radiusFull,
                          }}
                        >
                          <Text style={{ color: theme.accentPrimary, fontFamily: theme.semiBold, fontSize: 12 }}>
                            {skill}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {/* Working Hours & Rate */}
                <View style={{ flexDirection: "row", gap: 12 }}>
                  {profile.work_start_time && (
                    <View style={{ flex: 1, backgroundColor: theme.bgSecondary, padding: 12, borderRadius: theme.radiusMd }}>
                      <Text style={{ color: theme.textMuted, fontSize: 10, fontFamily: theme.medium, marginBottom: 4 }}>
                        WORKING HOURS
                      </Text>
                      <Text style={{ color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontSm }}>
                        {profile.work_start_time} - {profile.work_end_time}
                      </Text>
                    </View>
                  )}
                  {profile.price_amount && (
                    <View style={{ flex: 1, backgroundColor: theme.accentUltraLight, padding: 12, borderRadius: theme.radiusMd }}>
                      <Text style={{ color: theme.textMuted, fontSize: 10, fontFamily: theme.medium, marginBottom: 4 }}>
                        EXPECTED RATE
                      </Text>
                      <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold, fontSize: theme.fontSm }}>
                        PKR {Number(profile.price_amount).toLocaleString()} / {profile.price_type === "per_day" ? "day" : "hour"}
                      </Text>
                    </View>
                  )}
                </View>
              </>
            ) : (
              /* No Profile */
              <View style={{ alignItems: "center", paddingVertical: 30, gap: 12 }}>
                <View style={{
                  width: 72, height: 72, borderRadius: 36,
                  backgroundColor: theme.bgSecondary,
                  alignItems: "center", justifyContent: "center",
                }}>
                  <Ionicons name="person-outline" size={36} color={theme.textMuted} />
                </View>
                <Text style={{
                  color: theme.textPrimary,
                  fontFamily: theme.bold,
                  fontSize: theme.fontMd,
                  textAlign: "center",
                }}>
                  Profile Not Set Up
                </Text>
                <Text style={{
                  color: theme.textSecondary,
                  fontFamily: theme.regular,
                  fontSize: theme.fontSm,
                  textAlign: "center",
                  lineHeight: 20,
                  paddingHorizontal: 20,
                }}>
                  This labourer hasn't added their skills, experience, or expected rate yet. You can still contact them using the phone number in the header.
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
