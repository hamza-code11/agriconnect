import { Stack } from "expo-router";
export default function MachineryLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="machinery-details" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="edit-profile" />
    </Stack>
  );
}
