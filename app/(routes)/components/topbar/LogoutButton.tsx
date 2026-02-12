"use client";
import { logoutAction } from "@/app/login/actions/login.action";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRouter } from "next/navigation";
export default function LogoutButton() {
  const router = useRouter();
  const handleLogout = async () => {
    await logoutAction();
    router.push("/login");
  };
  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
    >
      <FontAwesomeIcon icon={faSignOutAlt} className="mr-3" />
      Logout
    </button>
  );
}
