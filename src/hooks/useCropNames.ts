// src/hooks/useCropNames.ts
import { cropnameService } from "@/services/cropname.service";
import { useQuery } from "@tanstack/react-query";

export function useCropNames() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["global-crops-dropdown"],
    queryFn: cropnameService.getAllForDropdown,
    staleTime: 1000 * 60 * 60,
  });

  return {
    cropNames: data?.data ?? [],
    isLoading,
    error,
  };
}