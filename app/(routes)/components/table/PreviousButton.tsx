"use client";

interface PreviousButtonProps {
  onClick: () => void;
  disabled: boolean;
}

export default function PreviousButton({
  onClick,
  disabled,
}: PreviousButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-2 md:px-4 py-1.5 md:py-2 border rounded-lg text-xs md:text-sm font-medium transition-colors ${
        disabled
          ? "border-gray-300 bg-gray-100 text-gray-400 cursor-not-allowed"
          : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
      }`}
    >
      Previous
    </button>
  );
}
