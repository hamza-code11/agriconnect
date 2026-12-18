// src/hooks/useMyReports.ts
import { useAuth } from "@/context/AuthContext";
import { userReportService } from "@/services/report.service";
import { useQuery } from "@tanstack/react-query";

export function useMyReports() {
  const { user } = useAuth();

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["my-reports"],
    queryFn: () => userReportService.getMyReports(),
    enabled: !!user,                // 👈 user login hone ke baad hi query chale
    staleTime: 0,                   // 👈 hamesha fresh data
    gcTime: 0,                      // 👈 unmount pe cache clear
    refetchOnMount: "always",       // 👈 page open hote hi fetch
    refetchOnWindowFocus: true,     // 👈 window focus pe fetch
    refetchInterval: 30 * 1000,     // auto-refresh
  });

  return {
    reports: data?.data ?? [],
    isLoading: isLoading || !user,  // 👈 user load hone tak loading dikhao
    isFetching,
    error,
    refetch,
  };
}

export function useMyReport(id: string) {
  const { user } = useAuth();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["my-report", id],
    queryFn: () => userReportService.getMyReport(id),
    enabled: !!id && !!user,
    staleTime: 0,
    refetchOnMount: "always",
  });

  return {
    report: data?.data ?? null,
    isLoading: isLoading || !user,
    error,
    refetch,
  };
}
