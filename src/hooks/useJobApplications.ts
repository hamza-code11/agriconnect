// src/hooks/useJobApplications.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { jobApplicationService } from "@/services/job-application.service";
import { useToast } from "@/context/ToastContext";

export function useJobApplications(hireRequestId: number) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data, isLoading } = useQuery({
    queryKey: ["job-applications", hireRequestId],
    queryFn: () => jobApplicationService.getJobApplications(hireRequestId),
    enabled: !!hireRequestId,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30, // Auto-refresh
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: "accepted" | "rejected" }) =>
      jobApplicationService.updateApplicationStatus(id, status),
    onSuccess: (res) => {
      showToast(res.message || "Status updated!", "success");
      queryClient.invalidateQueries({ queryKey: ["job-applications", hireRequestId] });
      queryClient.invalidateQueries({ queryKey: ["hire-requests"] });
      queryClient.invalidateQueries({ queryKey: ["hire-request"] });
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
  });

  return {
    applications: data?.data ?? [],
    isLoading,
    updateStatus: statusMutation.mutateAsync,
    isUpdating: statusMutation.isPending,
  };
}

export function useCreateApplication() {
  const { showToast } = useToast();
  return useMutation({
    mutationFn: jobApplicationService.createApplication,
    onSuccess: (res) => showToast(res.message, "success"),
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
  });
}



export function useLabourApplications() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["labour-applications"],
    queryFn: () => jobApplicationService.getLabourApplications(),
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30, // Auto-refresh
  });

  return {
    applications: data?.data ?? [],
    isLoading,
    error,
    refetch,
  };
}