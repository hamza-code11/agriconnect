import { Stack } from "expo-router";
export default function BuyerLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="all-farmers" />
      <Stack.Screen name="farmer-profile" />
      <Stack.Screen name="crop-list" />
      <Stack.Screen name="crop-detail" />
      <Stack.Screen name="report" />
    </Stack>
  );
}
