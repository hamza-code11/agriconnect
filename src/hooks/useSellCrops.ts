import { useToast } from "@/context/ToastContext";
import { sellCropService } from "@/services/sell-crop.service";
import type { CreateBuyerOfferPayload, CreateSellCropPayload } from "@/types/sell-crop";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";

export function useSellCrops(statusFilter?: string) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["sell-crops", page, statusFilter],
    queryFn: () => sellCropService.getFarmerCrops(page, statusFilter),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["sell-crops"] });
  };

  const addMutation = useMutation({
    mutationFn: (data: CreateSellCropPayload) => sellCropService.addCrop(data),
    onSuccess: (res) => {
      showToast(res.message || "Crop listed!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => sellCropService.updateCrop(id, data),
    onSuccess: (res) => {
      showToast(res.message || "Crop updated!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => sellCropService.deleteCrop(id),
    onSuccess: (res) => {
      showToast(res.message || "Crop deleted!", "success");
      invalidate();
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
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
    refetch, // 🔥 Yahan add kiya
    addCrop: addMutation.mutateAsync,
    isAdding: addMutation.isPending,
    updateCrop: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    deleteCrop: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}

export function useSellCropOffers(cropId: number) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["sell-crop-offers", cropId],
    queryFn: () => sellCropService.getCropOffers(cropId),
    enabled: !!cropId,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30,
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: "accepted" | "rejected" }) =>
      sellCropService.updateOfferStatus(id, status),
    onSuccess: (res) => {
      showToast(res.message || "Offer updated!", "success");
      queryClient.invalidateQueries({ queryKey: ["sell-crop-offers", cropId] });
      queryClient.invalidateQueries({ queryKey: ["sell-crops"] });
    },
    onError: (err: any) => showToast(err.response?.data?.message || "Failed.", "error"),
  });

  return {
    offers: data?.data ?? [],
    isLoading,
    refetch,
    updateStatus: statusMutation.mutateAsync,
    isUpdating: statusMutation.isPending,
  };
}


// src/hooks/useSellCrops.ts

export function useSellCrop(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["sell-crop", id],
    queryFn: () => sellCropService.getFarmerCrop(id),
    enabled: !!id,
    staleTime: 1000 * 30,
  });

  return {
    crop: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}



// ============================================
// BUYER: Create Offer/Purchase
// ============================================

export function useCreateBuyerOffer() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: (data: CreateBuyerOfferPayload) =>
      sellCropService.createBuyerOffer(data),
    onSuccess: (res) => {
      showToast(res.message || "Request sent!", "success");
      // Invalidate buyer's offers list + public crops (kyunki crop ka status change ho sakta hai later)
      queryClient.invalidateQueries({ queryKey: ["buyer-offers"] });
      queryClient.invalidateQueries({ queryKey: ["public-sell-crops"] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to send.", "error");
    },
  });
}

// ============================================
// BUYER: Get own offers/purchases
// ============================================

export function useBuyerOffers(
  status?: string,
  type?: string
) {
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ["buyer-offers", page, status, type],
    queryFn: () =>
      sellCropService.getBuyerOffers(page, { status, type }),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30, // auto-refresh like labour
  });

  return {
    offers: data?.data ?? [],
    isLoading,
    isFetching,
    error,
    refetch,
    totalPages: data?.last_page ?? 1,
    totalItems: data?.total ?? 0,
    currentPage: page,
    setCurrentPage: setPage,
  };
}

// ============================================
// BUYER: Get single offer detail
// ============================================

export function useBuyerOffer(id: number) {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["buyer-offer", id],
    queryFn: () => sellCropService.getBuyerOffer(id),
    enabled: !!id,
    staleTime: 1000 * 30,
  });

  return {
    offer: data?.data ?? null,
    isLoading,
    error,
    refetch,
  };
}

