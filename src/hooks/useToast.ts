import { useEffect, useState } from 'react';

interface ToastState {
  id: number;
  message: string;
  description?: string;
}

let counter = 0;

/**
 * Minimal toast queue — enough for the "Email copied" confirmation and any
 * future short status messages. Rendered by <ToastViewport> in App.tsx.
 */
export function useToast() {
  const [toasts, setToasts] = useState<ToastState[]>([]);

  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = window.setTimeout(() => {
      setToasts((current) => current.slice(1));
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toasts]);

  const notify = (message: string, description?: string) => {
    counter += 1;
    setToasts((current) => [...current, { id: counter, message, description }]);
  };

  const dismiss = (id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  return { toasts, notify, dismiss };
}

export type { ToastState };
