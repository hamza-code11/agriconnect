// src/hooks/usePublicMachineries.ts
import { useQuery } from "@tanstack/react-query";
import { machineryService } from "@/services/machinery.service";

export function usePublicMachineries(searchQuery?: string) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["public-machineries", searchQuery],
    queryFn: () => machineryService.getPublicMachineries(searchQuery),
    staleTime: 1000 * 30, // 30 seconds tak data fresh mana jayega
    refetchInterval: 1000 * 15, // 🔥 Har 15 second baad background mein refetch hoga
    refetchOnMount: true, // Screen open hote hi refetch
    refetchOnReconnect: true, // Internet wapas aane par refetch
  });

  return {
    machineries: data?.data ?? [],
    isLoading,
    error,
    refetch,
  };
}