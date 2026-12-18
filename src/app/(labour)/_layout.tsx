// app/(labour)/_layout.tsx
import { Stack } from "expo-router";

export default function LabourLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tabs group */}
      <Stack.Screen name="(tabs)" />
      
      {/* Detail & Form Screens */}
      <Stack.Screen name="set-availability" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="job-details" />
      <Stack.Screen name="report" />
    </Stack>
  );
}
