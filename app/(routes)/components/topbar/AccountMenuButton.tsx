"use client";

import { useApp } from "@/hooks/useApp";

export default function AccountMenuButton({
  children,
}: {
  children: React.ReactNode;
}) {
  const { accountMenuOpen, setAccountMenuOpen } = useApp();
  return (
    <button
      className="flex items-center space-x-2 md:space-x-3 p-2 rounded-lg hover:bg-gray-100"
      onClick={() => setAccountMenuOpen(!accountMenuOpen)}
    >
      {children}
    </button>
  );
}
