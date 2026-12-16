// src/context/ToastContext.tsx
import { createContext, useCallback, useContext, useState } from "react";
import { View, StyleSheet } from "react-native";
import Toast, { ToastData, ToastType } from "@/components/ui/toast";

type ToastContextType = {
  showToast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    
    // Ek waqt mein sirf 1 ya 2 toast show karein (spam rokne ke liye)
    setToasts((prev) => {
      const newToasts = [...prev, { id, message, type }];
      // Agar 3 se zyada ho jayen toh purane hata dein
      return newToasts.slice(-3); 
    });
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Container - Screen ke upar show hoga */}
      <View style={styles.toastContainer} pointerEvents="box-none">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onHide={removeToast} />
        ))}
      </View>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

const styles = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    top: 60, // SafeArea ke thora neeche
    left: 0,
    right: 0,
    zIndex: 9999,
  },
});
