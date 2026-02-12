"use client";

import { useRef, useEffect } from "react";
import { useApp } from "@/hooks/useApp";
import LogoutButton from "./LogoutButton";

export default function AccountDropDown() {
  const { accountMenuOpen, setAccountMenuOpen } = useApp(); // make sure you have a setter
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false); // close dropdown
      }
    }

    if (accountMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [accountMenuOpen, setAccountMenuOpen]);

  return (
    <div
      ref={dropdownRef}
      id="userDropdown"
      className={`
        absolute right-0 mt-2 z-50 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2
        transition-all duration-200 ease-out
        transform
        ${accountMenuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}
      `}
    >
      <LogoutButton />
    </div>
  );
}
