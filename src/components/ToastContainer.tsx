// components/ToastContainer.tsx
import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks"; // Ensure this path is correct
import { removeToast } from "../features/toastSlice";

export const ToastContainer = () => {
  // Use the typed selector to get toasts from state
  const toasts = useAppSelector((state) => state.toast.toasts);
  const dispatch = useAppDispatch();

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center justify-between min-w-[280px] px-4 py-3 rounded-xl border shadow-xl animate-slide-in-right ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-100 text-emerald-800"
              : toast.type === "error"
                ? "bg-red-50 border-red-100 text-red-800"
                : "bg-blue-50 border-blue-100 text-blue-800"
          }`}
        >
          <div className="flex items-center gap-3">
            {/* Status Icon */}
            {toast.type === "success" && (
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            )}
            <span className="text-sm font-bold tracking-tight">
              {toast.message}
            </span>
          </div>

          <button
            onClick={() => dispatch(removeToast(toast.id))}
            className="ml-4 p-1 hover:bg-black/5 rounded-md transition-colors"
          >
            <svg
              className="w-4 h-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Auto-remove timer */}
          <AutoRemove toastId={toast.id} />
        </div>
      ))}
    </div>
  );
};

// Helper component to handle individual timers
const AutoRemove = ({ toastId }: { toastId: string }) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(removeToast(toastId));
    }, 4000);
    return () => clearTimeout(timer);
  }, [toastId, dispatch]);
  return null;
};
