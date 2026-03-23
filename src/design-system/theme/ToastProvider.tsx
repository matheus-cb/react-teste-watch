import React, { createContext, useContext, ReactNode } from 'react';
import { Toast, ToastType } from '../components/atoms/Toast';
import { useToast } from '../../hooks/useToast';

interface ToastContextValue {
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showSuccess: (message: string) => void;
  showInfo: (message: string) => void;
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const { toast, hideToast, showError, showWarning, showSuccess, showInfo, showToast } =
    useToast();

  return (
    <ToastContext.Provider value={{ showError, showWarning, showSuccess, showInfo, showToast }}>
      {children}
      <Toast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onHide={hideToast}
      />
    </ToastContext.Provider>
  );
}

export function useToastContext(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToastContext must be used within ToastProvider');
  return ctx;
}
