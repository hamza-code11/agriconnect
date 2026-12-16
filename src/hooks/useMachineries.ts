// src/hooks/useMachineries.ts
import { useToast } from "@/context/ToastContext";
import { machineryService } from "@/services/machinery.service";
import type { CreateMachineryPayload, UpdateMachineryPayload } from "@/types/machinery";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";

export function useMachineries() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["machineries", page],
    queryFn: () => machineryService.getMachineries(page),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30, // 30s
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["machineries"] });
    queryClient.invalidateQueries({ queryKey: ["machinery-details"] });
  };

  const addMutation = useMutation({
    mutationFn: (data: CreateMachineryPayload) => machineryService.addMachinery(data),
    onSuccess: (res) => {
      showToast(res.message || "Machinery added!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed to add.", "error"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateMachineryPayload }) =>
      machineryService.updateMachinery(id, data),
    onSuccess: (res) => {
      showToast(res.message || "Machinery updated!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed to update.", "error"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => machineryService.deleteMachinery(id),
    onSuccess: (res) => {
      showToast(res.message || "Machinery deleted!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed to delete.", "error"),
  });

  // 🔥 New: Release Booking
  const releaseMutation = useMutation({
    mutationFn: (id: number) => machineryService.releaseBooking(id),
    onSuccess: (res) => {
      showToast(res.message || "Machinery is now available!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed to release.", "error"),
  });

  return {
    machineries: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage: page,
    setCurrentPage: setPage,
    addMachinery: addMutation.mutateAsync,
    isAdding: addMutation.isPending,
    updateMachinery: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deleteMachinery: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    releaseBooking: releaseMutation.mutateAsync,
    isReleasing: releaseMutation.isPending,
  };
}
