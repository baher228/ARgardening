import { useState, useCallback } from "react";
import { Platform } from "react-native";

export interface Toast {
  id: string;
  title: string;
  description?: string;
  duration?: number;
}

let toastId = 0;

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback(
    ({ title, description, duration = 3000 }: Omit<Toast, "id">) => {
      const id = String(toastId++);
      const newToast: Toast = { id, title, description, duration };

      setToasts((prev) => [...prev, newToast]);

      // Auto dismiss
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);

      return id;
    },
    []
  );

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toast, toasts, dismiss };
}
