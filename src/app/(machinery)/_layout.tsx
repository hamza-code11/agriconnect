import { Stack } from "expo-router";

export default function MachineryLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tabs Group (Home, Machinery List, Bookings, Profile) */}
      <Stack.Screen name="(tabs)" />
      
      {/* Detail & Form Screens */}
      <Stack.Screen name="machinery-details" />
      <Stack.Screen name="edit-machinery" />
      <Stack.Screen name="add-machinery" /> 
      <Stack.Screen name="bookings" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="report" />
    </Stack>
  );
}

