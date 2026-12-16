// src/hooks/useLabourJobs.ts
import { useQuery } from "@tanstack/react-query";
import { hireRequestService } from "@/services/hire-request.service";

export function useLabourJobs() {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["labour-jobs"],
    queryFn: () => hireRequestService.getLabourJobs(1),
    staleTime: 1000 * 15, // 15s
    refetchInterval: 1000 * 15, // 🔥 15 seconds (pehle 30s tha)
    refetchOnWindowFocus: true, // Screen focus hone par bhi refetch
  });

  return {
    jobs: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    refetch,
  };
}
