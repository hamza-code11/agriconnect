// src/hooks/useFarmerBookings.ts
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { bookingService } from "@/services/booking.service";

export function useFarmerBookings() {
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["farmer-bookings", page],
    queryFn: () => bookingService.getFarmerHistory(page),
    staleTime: 1000 * 30,
    refetchInterval: 1000 * 30,
  });

  return {
    bookings: data?.data ?? [],
    isLoading,
    isFetching,
    currentPage: page,
    setCurrentPage: setPage,
  };
}
