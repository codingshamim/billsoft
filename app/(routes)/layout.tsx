import { redirect } from "next/navigation";
import { getUserFromCookie } from "../login/actions/login.action";
import Sidebar from "./components/sidebar/Sidebar";
import TopBar from "./components/topbar/TopBar";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromCookie();
  if (!user) {
    redirect("/login");
  }
  return (
    <>
      <Sidebar />
      <div className="main-content ml-0 md:ml-64">
        <TopBar />

        {children}
      </div>
    </>
  );
}
