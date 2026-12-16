// src/hooks/usePublicMachineryDetails.ts
import { useQuery } from "@tanstack/react-query";
import { machineryService } from "@/services/machinery.service";

export function usePublicMachineryDetails(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["public-machinery-details", id],
    queryFn: () => machineryService.getPublicMachineryDetails(id),
    enabled: !!id,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30,
  });

  return {
    details: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}
