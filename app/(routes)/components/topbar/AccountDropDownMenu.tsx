import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function AccountDropDownMenu() {
  return (
    <Link
      href="/profile"
      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black"
    >
      <FontAwesomeIcon icon={faUserCircle} />
      Profile
    </Link>
  );
}
