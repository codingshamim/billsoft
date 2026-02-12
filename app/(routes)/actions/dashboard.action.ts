"use server";

import { getUserFromCookie } from "@/app/login/actions/login.action";
import dbConnect from "@/connect/dbConnect";
import { Customer } from "@/models/Customer";

interface DashboardStatsParams {
  month?: string; // Format: YYYY-MM
}

export async function dashboardStats(params?: DashboardStatsParams) {
  const user = await getUserFromCookie();
  if (!user) {
    return null;
  }

  await dbConnect();

  const role = user.role;
  const { month } = params || {};

  // Calculate date range for the selected month
  let startDate: Date | undefined;
  let endDate: Date | undefined;

  if (month) {
    // Parse month (format: YYYY-MM)
    const [year, monthNum] = month.split("-").map(Number);
    startDate = new Date(year, monthNum - 1, 1); // First day of month
    endDate = new Date(year, monthNum, 0, 23, 59, 59, 999); // Last day of month
  }

  // Build base filter for month if provided
  const monthFilter = month
    ? {
        joinDate: {
          $gte: startDate!.toISOString().split("T")[0],
          $lte: endDate!.toISOString().split("T")[0],
        },
      }
    : {};

  if (role === "admin") {
    // Admin sees all customers
    const totalCustomers = await Customer.countDocuments(monthFilter);

    const pendingSuspensions = await Customer.find({
      ...monthFilter,
      $expr: { $eq: ["$joinDate", "$suspendDate"] },
    }).countDocuments();

    // Calculate revenue for the month
    const revenue = await calculateRevenue(monthFilter);

    return {
      totalCustomers,
      pendingSuspensions,
      revenue,
    };
  } else {
    // Non-admin sees only their customers
    const userFilter = { referredBy: user?.id, ...monthFilter };

    const totalCustomers = await Customer.countDocuments(userFilter);

    const pendingSuspensions = await Customer.find({
      ...userFilter,
      $expr: { $eq: ["$joinDate", "$suspendDate"] },
    }).countDocuments();

    // Calculate revenue for the month
    const revenue = await calculateRevenue(userFilter);

    return {
      totalCustomers,
      pendingSuspensions,
      revenue,
    };
  }
}

// Helper function to calculate revenue
async function calculateRevenue(filter: Record<string, unknown>) {
  try {
    const customers = await Customer.find(filter).lean();

    const totalRevenue = customers.reduce((sum, customer) => {
      return sum + (customer.collectedAmount || 0);
    }, 0);

    return totalRevenue;
  } catch (error) {
    console.error("Error calculating revenue:", error);
    return 0;
  }
}

// Get current month revenue (for comparison or default display)
export async function getCurrentMonthRevenue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const currentMonth = `${year}-${month}`;

  const stats = await dashboardStats({ month: currentMonth });
  return stats?.revenue || 0;
}
