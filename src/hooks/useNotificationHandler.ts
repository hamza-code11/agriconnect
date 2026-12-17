// src/hooks/useNotificationHandler.ts
import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export function useNotificationHandler() {
  const router = useRouter();

  useEffect(() => {
    // 1. Jab user notification par click kare (Background se app khule)
    const responseSubscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;

      // 🔔 Task reminder
      if (data?.type === "task_reminder" && data?.crop_id) {
        router.push(`/crop-details?id=${data.crop_id}`);
      }

      // 💼 Job application status (accept/reject) → labour
      if (data?.type === "job_application_status" && data?.hire_request_id) {
        router.push(`/(labour)/job-details?id=${data.hire_request_id}` as never);
      }

      // 🛒 Farmer: naya purchase/offer aaya → us crop ke details
      if (data?.type === "sell_crop_offer_new" && data?.sell_crop_id) {
        router.push(`/(farmer)/sell-crop-details?id=${data.sell_crop_id}` as never);
      }

      // 💰 Buyer: offer/purchase ka status (accept/reject) → my purchases
      if (data?.type === "sell_crop_offer_status") {
        router.push(`/(buyer)/(tabs)/my-purchases` as never);
      }
    });

    // 2. Jab notification foreground (app open) mein aaye
    const notificationSubscription = Notifications.addNotificationReceivedListener((notification) => {
      // Foreground mein banner already `setNotificationHandler` se show ho jata hai
    });

    return () => {
      responseSubscription.remove();
      notificationSubscription.remove();
    };
  }, [router]);
}