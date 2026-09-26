import { createContext, useContext } from 'react';

export type ToastNotify = (message: string, description?: string) => void;

/**
 * Shared toast channel.
 *
 * The provider lives in App.tsx and the viewport is rendered once at the app
 * root, so any section can raise a confirmation without owning any state.
 * Outside a provider the hook degrades to a no-op rather than throwing.
 */
export const ToastContext = createContext<ToastNotify | null>(null);

export function useToastNotify(): ToastNotify {
  return useContext(ToastContext) ?? (() => {});
}
