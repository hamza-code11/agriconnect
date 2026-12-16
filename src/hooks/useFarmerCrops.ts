// src/hooks/useFarmerCrops.ts
import { farmerCropService } from "@/services/farmer-crop.service";
import type { CreateCropPayload, UpdateCropPayload } from "@/types/farmer-crop";
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export function useFarmerCrops(statusFilter?: string) {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);

  // 1. Fetch Crops Query
  const { 
    data, 
    isLoading, 
    isFetching, 
    error 
  } = useQuery({
    queryKey: ["farmer-crops", page, statusFilter],
    queryFn: () => farmerCropService.getCrops(page, statusFilter),
    placeholderData: keepPreviousData, 
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  // 2. Add Crop Mutation
  const addMutation = useMutation({
    mutationFn: (newCrop: CreateCropPayload) => farmerCropService.addCrop(newCrop),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["farmer-crops"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });

  // 3. Update Crop Mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateCropPayload }) => 
      farmerCropService.updateCrop(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["farmer-crops"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });

  // 4. Delete Crop Mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => farmerCropService.deleteCrop(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["farmer-crops"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });

  return {
    crops: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage: page,
    setCurrentPage: setPage,
    
    // Mutations
    addCrop: addMutation.mutateAsync,
    isAdding: addMutation.isPending,
    
    updateCrop: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    
    deleteCrop: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}
