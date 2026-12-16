import { DeviceEventEmitter } from "react-native";

export const TASKS_CHANGED = "tasks:changed";

export const emitTasksChanged = () => {
  DeviceEventEmitter.emit(TASKS_CHANGED);
};

export const onTasksChanged = (cb: () => void) => {
  const sub = DeviceEventEmitter.addListener(TASKS_CHANGED, cb);
  return () => sub.remove();
};
