"use client";

import * as ToastPrimitive from "@radix-ui/react-toast";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AlertIcon, CheckCircleIcon, CloseIcon, XCircleIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type ToastVariant = "info" | "success" | "error";

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

let nextId = 1;

const variantStyles: Record<ToastVariant, string> = {
  info: "border-line-strong",
  success: "border-turquoise/60",
  error: "border-rose/60",
};

const variantIcons: Record<ToastVariant, ReactNode> = {
  info: <AlertIcon size={18} className="text-saffron" />,
  success: <CheckCircleIcon size={18} className="text-turquoise" />,
  error: <XCircleIcon size={18} className="text-rose" />,
};

export function ToastProvider({
  children,
  dir = "ltr",
  closeLabel = "Close",
}: {
  children: ReactNode;
  dir?: "ltr" | "rtl";
  closeLabel?: string;
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const remove = useCallback((id: number) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((options: ToastOptions) => {
    const id = nextId++;
    setToasts((current) => [...current, { id, variant: "info", ...options }]);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      <ToastPrimitive.Provider swipeDirection={dir === "rtl" ? "left" : "right"} duration={5000}>
        {children}
        {toasts.map((item) => (
          <ToastPrimitive.Root
            key={item.id}
            open
            onOpenChange={(open) => {
              if (!open) remove(item.id);
            }}
            className={cn(
              "flex items-start gap-3 rounded-xl border bg-bg-elevated p-3.5 shadow-[var(--shadow-card)] data-[state=closed]:opacity-0",
              variantStyles[item.variant ?? "info"],
            )}
          >
            <span className="mt-0.5 shrink-0">{variantIcons[item.variant ?? "info"]}</span>
            <div className="flex flex-1 flex-col gap-0.5">
              <ToastPrimitive.Title className="text-sm font-semibold text-ink">
                {item.title}
              </ToastPrimitive.Title>
              {item.description ? (
                <ToastPrimitive.Description className="text-xs leading-5 text-muted">
                  {item.description}
                </ToastPrimitive.Description>
              ) : null}
            </div>
            <ToastPrimitive.Close
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-faint transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/30"
              aria-label={closeLabel}
            >
              <CloseIcon size={14} />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport
          dir={dir}
          className="fixed bottom-4 end-4 z-[60] flex w-[min(92vw,24rem)] flex-col gap-2 outline-none"
        />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
