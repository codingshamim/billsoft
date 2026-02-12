// components/Sidebar.tsx
import { getUserFromCookie } from "@/app/login/actions/login.action";
import Branding from "./Branding";
import SidebarContainer from "./SidebarContainer";
import SidebarItem from "./SidebarItem";
import sidebarData from "@/data/sidebar-data";

export default async function Sidebar() {
  const user = await getUserFromCookie();
  const role = user?.role || "";

  return (
    <SidebarContainer>
      {/* Branding */}
      <Branding />

      {/* Navigation */}
      <nav className="mt-6 px-3">
        {sidebarData.map((item) => (
          <SidebarItem role={role} key={item.id} item={item} />
        ))}
      </nav>
    </SidebarContainer>
  );
}
