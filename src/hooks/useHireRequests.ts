// src/hooks/useHireRequests.ts
import { useToast } from "@/context/ToastContext";
import { hireRequestService } from "@/services/hire-request.service";
import type { CreateHireRequestPayload, UpdateHireRequestPayload } from "@/types/hire-request";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export function useHireRequests(statusFilter?: string) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["hire-requests", page, statusFilter],
    queryFn: () => hireRequestService.getHireRequests(page, statusFilter),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  // 🔥 Invalidate both list & single job caches
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["hire-requests"] });
    queryClient.invalidateQueries({ queryKey: ["hire-request"] });
  };

  const addMutation = useMutation({
    mutationFn: (data: CreateHireRequestPayload) =>
      hireRequestService.addHireRequest(data),
    onSuccess: (res) => {
      showToast(res.message || "Hire request created!", "success");
      invalidate();
    },
    onError: (err: any) =>
      showToast(
        err.response?.data?.message || "Failed to create hire request.",
        "error"
      ),
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: UpdateHireRequestPayload;
    }) => hireRequestService.updateHireRequest(id, data),
    onSuccess: (res) => {
      showToast(res.message || "Hire request updated!", "success");
      invalidate();
    },
    onError: (err: any) =>
      showToast(
        err.response?.data?.message || "Failed to update hire request.",
        "error"
      ),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => hireRequestService.deleteHireRequest(id),
    onSuccess: (res) => {
      showToast(res.message || "Hire request deleted!", "success");
      invalidate();
    },
    onError: (err: any) =>
      showToast(
        err.response?.data?.message || "Failed to delete hire request.",
        "error"
      ),
  });

  return {
    hireRequests: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage: page,
    setCurrentPage: setPage,

    addHireRequest: addMutation.mutateAsync,
    isAdding: addMutation.isPending,

    updateHireRequest: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,

    deleteHireRequest: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}

export function useHireRequest(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["hire-request", id],
    queryFn: () => hireRequestService.getHireRequest(id),
    enabled: !!id,
    staleTime: 1000 * 30,
  });

  return {
    job: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}

