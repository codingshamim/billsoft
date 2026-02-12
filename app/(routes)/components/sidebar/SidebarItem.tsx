// components/SidebarItem.tsx
"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useState } from "react";
import { SidebarMenuItem } from "@/data/sidebar-data";
import { usePathname } from "next/navigation";

interface SidebarItemProps {
  item: SidebarMenuItem;
  role: string;
}
export default function SidebarItem({ item, role }: SidebarItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const hasDropdown = item.dropDown.length > 0;
  const pathName = usePathname();

  // ❌ Hide Users menu if role is not admin
  if (item.menuName === "Users" && role !== "admin") {
    return null;
  }

  const isActive =
    pathName === item.target ||
    item.dropDown.some((d) => d.target === pathName);

  // If it has a dropdown, render as a button with submenu
  if (hasDropdown) {
    return (
      <div className="mb-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="sidebar-menu-item w-full flex items-center justify-between px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center">
            <FontAwesomeIcon icon={item.iconName} className="w-5 mr-3" />
            <span>{item.menuName}</span>
          </div>
          <FontAwesomeIcon
            icon={faChevronDown}
            className={`w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div
          className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-200 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {item.dropDown.map((dropdownItem) => (
            <Link
              key={dropdownItem.id}
              href={dropdownItem.target}
              className={`flex items-center px-4 py-2 text-sm text-gray-600 hover:text-black rounded-lg hover:bg-gray-100 transition-colors ${
                pathName === dropdownItem.target ? "bg-gray-200 text-black" : ""
              }`}
            >
              <FontAwesomeIcon
                icon={dropdownItem.iconName}
                className="w-4 mr-2 text-black"
              />
              <span>{dropdownItem.menuName}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <Link
      href={item.target}
      className={`flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors ${
        isActive ? "bg-gray-200 !text-black" : ""
      }`}
    >
      <FontAwesomeIcon icon={item.iconName} className="w-5 mr-3" />
      <span>{item.menuName}</span>
    </Link>
  );
}
