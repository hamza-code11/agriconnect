import { api } from "@/lib/api";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const registerForPushNotifications = async () => {
  try {
    if (!Device.isDevice) {
      throw new Error("Push notifications require a physical device.");
    }

    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } =
        await Notifications.requestPermissionsAsync();

      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      throw new Error("Notification permission not granted.");
    }

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "Default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#27851F",
      });

      await Notifications.setNotificationChannelAsync("tasks", {
        name: "Task Reminders",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#27851F",
        sound: "task_alert.mp3",
      });
    }

    const projectId =
      Constants.easConfig?.projectId ??
      Constants.expoConfig?.extra?.eas?.projectId;

    if (!projectId) {
      throw new Error("EAS project ID not found.");
    }

    const token = await Notifications.getExpoPushTokenAsync({
      projectId,
    });

    return token.data;
  } catch (error) {
    console.error("Push notification registration failed:", error);
    throw error;
  }
};

export const saveDeviceToken = async () => {
  try {
    const expoPushToken = await registerForPushNotifications();

    await api.post("/device-tokens", {
      device_token: expoPushToken,
      device_type: Platform.OS,
    });

    console.log("Push token saved successfully.");

    return expoPushToken;
  } catch (error) {
    console.error("Failed to save device token:", error);
    return null;
  }
};

