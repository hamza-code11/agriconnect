// src/hooks/useFarmerTasks.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { farmerTaskService } from "@/services/farmer-task.service";
import { useToast } from "@/context/ToastContext";
import type { CreateTaskPayload } from "@/types/farmer-task";

export function useFarmerTasks(cropId: number) {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  // 1. Fetch Tasks
  const { 
    data, 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ["farmer-tasks", cropId],
    queryFn: () => farmerTaskService.getTasks(cropId),
    enabled: !!cropId, // Sirf tab fetch karein jab cropId mojood ho
  });

  // 2. Add Task Mutation
  const addMutation = useMutation({
    mutationFn: (newTask: CreateTaskPayload) => farmerTaskService.addTask(newTask),
    onSuccess: () => {
      showToast("Task added successfully!", "success");
      queryClient.invalidateQueries({ queryKey: ["farmer-tasks", cropId] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to add task.", "error");
    },
  });

  // 3. Toggle Task Mutation
  const toggleMutation = useMutation({
    mutationFn: (id: number) => farmerTaskService.toggleTask(id),
    onSuccess: () => {
      // Yahan toast nahi dikha rahe taake UI fast lage (optional)
      queryClient.invalidateQueries({ queryKey: ["farmer-tasks", cropId] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to update task.", "error");
    },
  });

  // 4. Delete Task Mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => farmerTaskService.deleteTask(id),
    onSuccess: () => {
      showToast("Task deleted successfully!", "success");
      queryClient.invalidateQueries({ queryKey: ["farmer-tasks", cropId] });
    },
    onError: (err: any) => {
      showToast(err.response?.data?.message || "Failed to delete task.", "error");
    },
  });

  return {
    tasks: data?.data ?? [],
    isLoading,
    error,
    isActionLoading: addMutation.isPending || deleteMutation.isPending,
    
    // Mutations
    addTask: addMutation.mutateAsync,
    toggleTask: toggleMutation.mutate,
    deleteTask: deleteMutation.mutateAsync,
  };
}

