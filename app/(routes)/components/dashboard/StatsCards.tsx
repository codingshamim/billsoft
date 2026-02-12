import {
  faClock,
  faDollarSign,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import StatsCard from "./StatsCard";
import { dashboardStats } from "../../actions/dashboard.action";

interface StatsCardsProps {
  month?: string;
}

export default async function StatsCards({ month }: StatsCardsProps) {
  const stats = await dashboardStats({ month });

  // Format revenue with commas
  const formatRevenue = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "decimal",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get month name for display
  const getMonthName = (monthStr?: string) => {
    if (!monthStr) return "All Time";
    const [year, month] = monthStr.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
      <StatsCard
        icon={faUsers}
        title={month ? `Customers (${getMonthName(month)})` : "Total Customers"}
        value={stats?.totalCustomers || 0}
        iconBg="bg-blue-100"
        iconColor="text-blue-600"
      />
      <StatsCard
        icon={faClock}
        title="Pending Suspensions"
        value={stats?.pendingSuspensions || 0}
        iconBg="bg-orange-100"
        iconColor="text-orange-600"
      />

      <StatsCard
        icon={faDollarSign}
        title={month ? `Revenue (${getMonthName(month)})` : "Total Revenue"}
        value={formatRevenue(stats?.revenue || 0)}
        iconBg="bg-green-100"
        iconColor="text-green-600"
        prefix="৳"
      />
    </div>
  );
}
