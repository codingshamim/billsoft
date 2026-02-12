"use client";
import { useApp } from "@/hooks/useApp";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function MobileMenuButton() {
  const { sidebarOpen, setSidebarOpen } = useApp();
  const handleToggleMenu = () => {
    // This function will toggle the visibility of the sidebar on mobile devices
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <button
      onClick={handleToggleMenu}
      className="mobile-menu-btn text-gray-700 hover:text-black mr-4"
    >
      <FontAwesomeIcon icon={faBars} />
    </button>
  );
}
