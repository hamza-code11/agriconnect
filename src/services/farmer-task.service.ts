// src/services/farmer-task.service.ts
import { api } from "@/lib/api";
import type { FarmerTasksResponse, CreateTaskPayload, FarmerTask } from "@/types/farmer-task";

export const farmerTaskService = {
  // Fetch tasks for a specific crop
  getTasks: async (cropId: number): Promise<FarmerTasksResponse> => {
    const response = await api.get(`/farmer/crops/${cropId}/tasks`);
    return response.data;
  },

  // Add new task (One-time or Regular)
  addTask: async (data: CreateTaskPayload): Promise<{ message: string; task: FarmerTask }> => {
    const response = await api.post("/farmer/tasks", data);
    return response.data;
  },

  // Toggle task completion
  toggleTask: async (id: number): Promise<{ message: string; task: FarmerTask }> => {
    const response = await api.patch(`/farmer/tasks/${id}/toggle`);
    return response.data;
  },

  // Delete task
  deleteTask: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/farmer/tasks/${id}`);
    return response.data;
  },
};
