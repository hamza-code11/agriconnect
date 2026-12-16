import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { labourProfileService } from "@/services/labour-profile.service";
import { useToast } from "@/context/ToastContext";
import type { SaveLabourProfilePayload } from "@/types/labour-profile";

export function useLabourProfile() {
  const { data, isLoading } = useQuery({
    queryKey: ["labour-profile"],
    queryFn: labourProfileService.getProfile,
    staleTime: 1000 * 30,
  });

  return {
    profile: data?.data ?? null,
    isLoading,
  };
}

export function useSaveLabourProfile() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (data: SaveLabourProfilePayload) => labourProfileService.saveProfile(data),
    onSuccess: (res) => {
      showToast(res.message || "Profile saved!", "success");
      queryClient.invalidateQueries({ queryKey: ["labour-profile"] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to save profile.", "error");
    },
  });
}
