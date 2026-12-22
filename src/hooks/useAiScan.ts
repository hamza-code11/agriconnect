// src/hooks/useAiScan.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { aiScanService } from "@/services/ai-scan.service";

export function usePredictCrop() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: aiScanService.predict,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crop-scans"] });
    },
  });
}

export function useCropScans() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["crop-scans"],
    queryFn: aiScanService.getHistory,
    staleTime: 60 * 1000,
    refetchOnMount: "always",
  });

  return {
    scans: data?.data ?? [],
    isLoading,
    error,
    refetch,
  };
}

export function useCropScanDetail(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["crop-scan", id],
    queryFn: () => aiScanService.getDetail(id),
    enabled: !!id,
    staleTime: 60 * 1000,
  });

  return {
    scan: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}
