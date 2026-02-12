import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import AccountDropDown from "./AccountDropDown";
import AccountMenuButton from "./AccountMenuButton";
import { getUserFromCookie } from "@/app/login/actions/login.action";

export default async function AccountMenu() {
  const user = await getUserFromCookie();

  return (
    <div className="relative">
      <AccountMenuButton>
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full gradient-bg flex items-center justify-center text-white font-semibold text-sm">
          {user?.name.charAt(0) || "U"}
        </div>
        <div className="text-left hidden md:block">
          <p className="text-sm font-semibold text-gray-700 capitalize">
            {user?.name || "User"}
          </p>
          <p className="text-xs text-gray-500">{user?.email || "No email"}</p>
        </div>
        <FontAwesomeIcon
          icon={faChevronDown}
          className="text-xs text-gray-500 hidden md:block"
        />
      </AccountMenuButton>
      <AccountDropDown />
    </div>
  );
}
