"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function MonthSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const monthParam = searchParams.get("month");

  // Get current month in YYYY-MM format
  const getCurrentMonth = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}`;
  };

  const [selectedMonth, setSelectedMonth] = useState(
    monthParam || getCurrentMonth(),
  );

  // Update URL when month changes
  const handleMonthChange = (newMonth: string) => {
    setSelectedMonth(newMonth);
    const params = new URLSearchParams(searchParams.toString());
    params.set("month", newMonth);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  // Sync with URL changes
  useEffect(() => {
    if (monthParam && monthParam !== selectedMonth) {
      setSelectedMonth(monthParam);
    }
  }, [monthParam, selectedMonth]);

  return (
    <div className="mb-6">
      <label
        htmlFor="month-selector"
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        Select Month
      </label>
      <input
        id="month-selector"
        type="month"
        value={selectedMonth}
        onChange={(e) => handleMonthChange(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700 cursor-pointer"
      />
    </div>
  );
}
