import type { ReactNode } from 'react';
import { ToastContext } from '../../hooks/useToastNotify';
import { useToast } from '../../hooks/useToast';
import { ToastViewport } from './ToastViewport';

interface ToastProviderProps {
  children: ReactNode;
}

/** Mounts the single toast viewport for the whole app. */
export function ToastProvider({ children }: ToastProviderProps) {
  const { toasts, notify, dismiss } = useToast();

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}
