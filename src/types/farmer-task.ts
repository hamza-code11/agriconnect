// src/types/farmer-task.ts

export type TaskType = "one_time" | "regular";

export type FarmerTask = {
  id: number;
  user_id: number;
  farmer_crop_id: number;
  title: string;
  type: TaskType;
  task_time: string; // Format: HH:MM:SS
  due_date: string | null;
  start_date: string | null;
  end_date: string | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
};

export type FarmerTasksResponse = {
  data: FarmerTask[];
};

export type CreateTaskPayload = {
  farmer_crop_id: number;
  title: string;
  type: TaskType;
  task_time: string; // Format: HH:MM
  due_date?: string | null;
  start_date?: string | null;
  end_date?: string | null;
};
