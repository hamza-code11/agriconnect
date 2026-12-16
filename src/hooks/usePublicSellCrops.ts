// src/hooks/usePublicSellCrops.ts
import { useQuery } from "@tanstack/react-query";
import { sellCropService } from "@/services/sell-crop.service";

export function usePublicSellCrops(search?: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["public-sell-crops", search],
    queryFn: () => sellCropService.getPublicCrops(search),
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30,
  });

  return {
    crops: data?.data ?? [],
    isLoading,
    error,
    refetch,
  };
}
