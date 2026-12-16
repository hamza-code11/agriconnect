// src/hooks/useBookingCode.ts
import { useMutation } from "@tanstack/react-query";
import { bookingService } from "@/services/booking.service";
import { useToast } from "@/context/ToastContext";

export function useBookingCode() {
  const { showToast } = useToast();

  const generateMutation = useMutation({
    mutationFn: (machineryId: number) => bookingService.generateCode(machineryId),
    onSuccess: (res) => {
      showToast(res.message || "Code generated!", "success");
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to generate code.", "error");
    },
  });

  return {
    generateCode: generateMutation.mutateAsync,
    isGenerating: generateMutation.isPending,
  };
}
