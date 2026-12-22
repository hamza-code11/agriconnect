
// import {
//   DarkTheme,
//   DefaultTheme,
//   Stack,
//   ThemeProvider,
// } from "expo-router";
// import * as SplashScreen from "expo-splash-screen";
// import { StatusBar } from "expo-status-bar";
// import { useState } from "react";
// import { useColorScheme, View } from "react-native";

// import {
//   PlusJakartaSans_300Light,
//   PlusJakartaSans_400Regular,
//   PlusJakartaSans_500Medium,
//   PlusJakartaSans_600SemiBold,
//   PlusJakartaSans_700Bold,
//   PlusJakartaSans_800ExtraBold,
//   useFonts,
// } from "@expo-google-fonts/plus-jakarta-sans";

// import AppSplash from "@/components/app-splash";

// SplashScreen.preventAutoHideAsync();

// export default function RootLayout() {
//   const colorScheme = useColorScheme();
//   const [showSplash, setShowSplash] = useState(true);

//   const [fontsLoaded, fontError] = useFonts({
//     PlusJakartaSans_300Light,
//     PlusJakartaSans_400Regular,
//     PlusJakartaSans_500Medium,
//     PlusJakartaSans_600SemiBold,
//     PlusJakartaSans_700Bold,
//     PlusJakartaSans_800ExtraBold,
//   });

//   if (!fontsLoaded && !fontError) return null;

//   return (
//     <ThemeProvider
//       value={colorScheme === "dark" ? DarkTheme : DefaultTheme as any}
//     >
//       <StatusBar style="dark" />

//       <View style={{ flex: 1 }}>
//         <Stack screenOptions={{ headerShown: false }}>
//           <Stack.Screen name="index" />
//           <Stack.Screen name="(auth)" />
//         </Stack>

//         {showSplash && (
//           <AppSplash onFinish={() => setShowSplash(false)} />
//         )}
//       </View>
//     </ThemeProvider>
//   );
// }






import AppSplash from "@/components/app-splash";
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { useColorScheme, View } from "react-native";

import {
  PlusJakartaSans_300Light,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";

import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import { useNotificationHandler } from "@/hooks/useNotificationHandler";
import QueryProvider from "@/providers/QueryProvider";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [showSplash, setShowSplash] = useState(true);

  useNotificationHandler();

  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_300Light,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    NotoNastaliqUrdu: require("@/assets/fonts/NotoNastaliqUrdu-Regular.ttf"),
  });

  if (!fontsLoaded && !fontError) return null;

  return (
    <QueryProvider>
      <AuthProvider>
        <ToastProvider>
          <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme as any}>
            <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
            <View style={{ flex: 1 }}>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="my-reports" />
              </Stack>

              {showSplash && <AppSplash onFinish={() => setShowSplash(false)} />}
            </View>
          </ThemeProvider>
        </ToastProvider>
      </AuthProvider>
    </QueryProvider>
  );
}