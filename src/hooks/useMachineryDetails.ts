// src/hooks/useMachineryDetails.ts
import { machineryService } from "@/services/machinery.service";
import { useQuery } from "@tanstack/react-query";

export function useMachineryDetails(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["machinery-details", id],
    queryFn: () => machineryService.getMachineryDetails(id),
    enabled: !!id,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30, // Auto-refresh har 30s
  });

  return {
    details: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}

