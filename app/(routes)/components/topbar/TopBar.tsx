import AccountMenu from "./AccountMenu";
import MobileMenuButton from "./MobileMenuButton";

export default function TopBar() {
  return (
    <div className="bg-white shadow-sm sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Mobile Menu Button */}
        <MobileMenuButton />
        <div></div>
        <div className="flex items-center space-x-2 md:space-x-4 ml-2 md:ml-4">
          {/* Account Menu */}
          <AccountMenu />
        </div>
      </div>
    </div>
  );
}
