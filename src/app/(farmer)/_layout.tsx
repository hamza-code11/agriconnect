import { Stack } from "expo-router";

export default function FarmerLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Tabs group */}
      <Stack.Screen name="(tabs)" />
      
      {/* Detail & Form Screens */}
      <Stack.Screen name="add-crop" />
      <Stack.Screen name="crop-details" />
      <Stack.Screen name="hire-labour" />
      <Stack.Screen name="my-labour-jobs" />
      <Stack.Screen name="labour-details" />
      <Stack.Screen name="edit-labour-job" />
      <Stack.Screen name="machinery" />
      <Stack.Screen name="machinery-details" />


      <Stack.Screen name="add-sell-crop" />
      <Stack.Screen name="sell-crop-details" />
      <Stack.Screen name="edit-sell-crop" />

      <Stack.Screen name="notifications" />
      <Stack.Screen name="edit-profile" /> 

      <Stack.Screen name="roles" /> 
      <Stack.Screen name="my-bookings" /> 
      <Stack.Screen name="report" />
      <Stack.Screen name="my-reports" />

      <Stack.Screen name="history" />

    </Stack>
  );
}

