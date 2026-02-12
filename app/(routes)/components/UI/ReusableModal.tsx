import React from "react";

export type ModalMode = "confirm" | "delete" | "success" | "warning";

interface ReusableModalProps {
  isOpen: boolean;
  mode?: ModalMode;
  title?: string;
  message: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  onClose: () => void;
  loading?: boolean; // ✅ loading for delete/confirm
}

const modeConfig: Record<
  ModalMode,
  {
    bgColor: string;
    accentColor: string;
    confirmText: string;
    icon: JSX.Element;
  }
> = {
  confirm: {
    bgColor: "bg-blue-600 hover:bg-blue-700",
    accentColor: "text-blue-600",
    confirmText: "Confirm",
    icon: (
      <svg
        className="w-16 h-16 text-blue-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  delete: {
    bgColor: "bg-red-600 hover:bg-red-700",
    accentColor: "text-red-600",
    confirmText: "Delete",
    icon: (
      <svg
        className="w-16 h-16 text-red-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    ),
  },
  success: {
    bgColor: "bg-green-600 hover:bg-green-700",
    accentColor: "text-green-600",
    confirmText: "OK",
    icon: (
      <svg
        className="w-16 h-16 text-green-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  warning: {
    bgColor: "bg-yellow-500 hover:bg-yellow-600",
    accentColor: "text-yellow-600",
    confirmText: "Proceed",
    icon: (
      <svg
        className="w-16 h-16 text-yellow-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
    ),
  },
};

export default function ReusableModal({
  isOpen,
  mode = "confirm",
  title,
  message,
  onConfirm,
  onCancel,
  onClose,
  loading = false,
}: ReusableModalProps) {
  if (!isOpen) return null;

  const config = modeConfig[mode];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-4 animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all duration-300 animate-scaleIn">
        {/* Top colored border */}
        <div className={`h-1 ${config.bgColor.split(" ")[0]}`} />

        <div className="p-6 md:p-8">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div
                className={`absolute inset-0 ${config.accentColor} opacity-20 rounded-full animate-ping`}
              />
              <div className="relative animate-bounceIn">{config.icon}</div>
            </div>
          </div>

          {/* Title */}
          <h2
            className={`text-2xl font-bold text-center mb-3 ${config.accentColor} animate-slideDown`}
          >
            {title || mode.charAt(0).toUpperCase() + mode.slice(1)}
          </h2>

          {/* Message */}
          <p className="text-gray-600 text-center mb-8 leading-relaxed animate-fadeIn animation-delay-200">
            {message}
          </p>

          {/* Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-center gap-3 animate-slideUp">
            {/* Cancel button */}
            {mode !== "success" && (
              <button
                onClick={onCancel || onClose}
                disabled={loading}
                className="px-6 py-3 rounded-lg font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all duration-200 transform hover:scale-105 active:scale-95 border border-gray-200 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            )}

            {/* Confirm / Delete / OK button */}
            <button
              onClick={mode === "success" ? onClose : onConfirm}
              disabled={loading}
              className={`px-6 py-3 text-white rounded-lg font-medium ${config.bgColor} transition-all duration-200 transform ${
                loading
                  ? "opacity-70 cursor-not-allowed"
                  : "hover:scale-105 active:scale-95"
              } shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
            >
              {loading ? (
                <>
                  <svg
                    className="w-5 h-5 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Processing...
                </>
              ) : (
                config.confirmText
              )}
            </button>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-all duration-200 p-1 hover:bg-gray-100 rounded-full transform hover:rotate-90"
          aria-label="Close modal"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
