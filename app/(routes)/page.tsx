import MonthSelector from "./components/dashboard/MonthSelect";
import StatsCards from "./components/dashboard/StatsCards";

interface DashboardPageProps {
  searchParams: {
    month?: string;
  };
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const { month } = searchParams;

  return (
    <div className="p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600">Overview of your business performance</p>
      </div>

      {/* Month Selector - Client Component */}
      <MonthSelector />

      {/* Stats Cards - Server Component with month filter */}
      <StatsCards month={month} />

      {/* Rest of your dashboard content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add your charts, tables, etc. here */}
      </div>
    </div>
  );
}
