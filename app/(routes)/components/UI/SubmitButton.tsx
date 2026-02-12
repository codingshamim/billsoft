import { ButtonHTMLAttributes } from "react";

interface SubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  loading?: boolean;
  loadingText?: string;
  icon?: string;
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
}

export default function SubmitButton({
  children,
  loading = false,
  loadingText = "Loading...",
  icon,
  variant = "primary",
  fullWidth = true,
  disabled,
  className = "",
  type = "submit",
  ...props
}: SubmitButtonProps) {
  const baseStyles =
    "font-semibold py-2.5 md:py-3 rounded-lg transition-opacity flex items-center justify-center text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed";

  const widthStyles = fullWidth ? "w-full" : "";

  const variantStyles = {
    primary: "gradient-bg text-white hover:opacity-90",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${baseStyles} ${widthStyles} ${variantStyles[variant]} ${className}`}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 md:h-5 md:w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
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
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          {loadingText}
        </>
      ) : (
        <>
          {icon && <i className={`${icon} mr-2`} aria-hidden="true" />}
          {children}
        </>
      )}
    </button>
  );
}
