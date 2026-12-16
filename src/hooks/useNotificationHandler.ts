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

      // 🔥 NAYA: Job application status (accept/reject)
      if (data?.type === "job_application_status" && data?.hire_request_id) {
        router.push(`/(labour)/job-details?id=${data.hire_request_id}` as never);
      }
    });

    // 2. Jab notification foreground (app open) mein aaye
    const notificationSubscription = Notifications.addNotificationReceivedListener((notification) => {
      // Foreground mein banner already `setNotificationHandler` se show ho jata hai
      // Yahan kuch custom karna ho toh kar sakte hain
    });

    return () => {
      responseSubscription.remove();
      notificationSubscription.remove();
    };
  }, [router]);
}