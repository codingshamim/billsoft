"use client";
import { useEffect, useState } from "react";
import Table from "@/app/(routes)/components/table/Table";
import TableHeader from "@/app/(routes)/components/table/TableHeader";
import PageTitle from "@/app/(routes)/components/UI/PageTitle";
import customerTableData from "@/data/customer-table-data";
import Pagination from "../../components/table/Pagination";
import CustomerTableRow from "../../components/customers/CustomerTableRow";
import { deleteCustomer, getCustomers } from "../actions/customer.action";
import ReusableModal from "../../components/UI/ReusableModal";
import { useRouter, useSearchParams } from "next/navigation";
import SearchBox from "../../components/topbar/SearchBox";
import DeleteAllCustomer from "./DeleteAllCustomer";

export interface Customer {
  _id: string;
  name: string;
  roomNumber: string;
  phone: string;
  joinDate: string;
  suspendDate?: string | null;
  referredBy?: { name: string };
  collectedAmount: number;
  status: "active" | "suspended" | "inactive";
  createdAt: string;
  updatedAt: string;
  __v: number;
  isSuspended: boolean;
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function Custmerpage() {
  const searchParams = useSearchParams();
  const suspendParam = searchParams.get("suspend");

  const [customerConfirmModal, setCustomerConfirmModal] = useState(false);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [suspendFilter, setSuspendFilter] = useState<string>(
    suspendParam || "",
  );
  const router = useRouter();
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });
  const [customerDeleteLoading, setCustomerDeleteLoading] = useState(false);

  const fetchCustomers = async (
    page: number,
    query?: string,
    suspend?: string,
  ) => {
    try {
      setLoading(true);
      setError(null);

      const response = await getCustomers({
        page,
        limit: 10,
        query,
        suspend: suspend || undefined,
      });

      setCustomers(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load customers";
      setError(errorMessage);
      console.error("Error fetching customers:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    fetchCustomers(1, query, suspendFilter); // fetch first page with search query
  };

  const handleSuspendFilterChange = (value: string) => {
    setSuspendFilter(value);
    // Update URL query parameter
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("suspend", value);
    } else {
      params.delete("suspend");
    }
    router.push(`?${params.toString()}`, { scroll: false });
    fetchCustomers(1, undefined, value);
  };

  // Initial load
  useEffect(() => {
    fetchCustomers(1, undefined, suspendParam || "");
  }, [suspendParam]);

  const handlePageChange = (page: number) => {
    fetchCustomers(page, undefined, suspendFilter);
  };

  const handleRetry = () => {
    fetchCustomers(pagination.page, undefined, suspendFilter);
  };

  const handleDelete = async (customerId: string) => {
    setCustomerConfirmModal(true);
    setCustomerId(customerId);
  };

  const handleEdit = (customerId: string) => {
    router.push(`/customers/edit/${customerId}`);
  };

  // Loading skeleton
  const LoadingSkeleton = () => (
    <>
      {[1, 2, 3, 4, 5].map((i) => (
        <tr key={i} className="animate-pulse">
          {/* Desktop Loading Row */}
          <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-8"></div>
          </td>
          <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </td>
          <td className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-20"></div>
          </td>
          <td className="hidden sm:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="hidden xl:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-24"></div>
          </td>
          <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="flex space-x-2">
              <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
            </div>
          </td>

          {/* Mobile Loading Card */}
          <td className="md:hidden p-0" colSpan={7}>
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full mr-3"></div>
                  <div>
                    <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                  <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          </td>
        </tr>
      ))}
    </>
  );

  // Error state
  const ErrorState = () => (
    <tr>
      <td colSpan={7} className="px-6 py-12">
        <div className="flex flex-col items-center justify-center">
          <svg
            className="h-12 w-12 text-red-500 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Failed to Load Customers
          </h3>
          <p className="text-sm text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </td>
    </tr>
  );

  // Empty state
  const EmptyState = () => (
    <tr>
      <td colSpan={7} className="px-6 py-12">
        <div className="flex flex-col items-center justify-center">
          <svg
            className="h-12 w-12 text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Customers Found
          </h3>
          <p className="text-sm text-gray-600">
            {suspendFilter
              ? `No customers found with suspend date within ±${suspendFilter} day${suspendFilter === "1" ? "" : "s"} from today.`
              : "Get started by creating your first customer."}
          </p>
        </div>
      </td>
    </tr>
  );

  const handleDeleteCustomer = async () => {
    try {
      setCustomerDeleteLoading(true);
      const response = await deleteCustomer(customerId!);
      if (response?.success) {
        setCustomerConfirmModal(false);
        fetchCustomers(pagination.page, undefined, suspendFilter);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete customer",
      );
    } finally {
      setCustomerDeleteLoading(false);
    }
  };

  return (
    <>
      <ReusableModal
        isOpen={customerConfirmModal}
        loading={customerDeleteLoading}
        onClose={() => setCustomerConfirmModal(false)}
        mode="delete"
        onConfirm={handleDeleteCustomer}
        title="Delete Customer"
        message="Are you sure you want to delete this customer?"
      />
      <div className="p-4 md:p-8">
        <PageTitle title="All Customers">
          Here you can view and manage all customers in the system.
        </PageTitle>

        <div className="mb-4 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <SearchBox onSearch={handleSearch} />
          </div>
          <DeleteAllCustomer />
          {/* Suspend Filter Dropdown */}
          <div className="w-full sm:w-auto">
            <select
              value={suspendFilter}
              onChange={(e) => handleSuspendFilterChange(e.target.value)}
              className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-700"
            >
              <option value="">All Customers</option>
              <option value="1">Suspended ±1 Day</option>
              <option value="3">Suspended ±3 Days</option>
              <option value="7">Suspended ±7 Days</option>
              <option value="30">Suspended ±30 Days</option>
            </select>
          </div>
        </div>

        {/* Active Filter Indicator */}
        {suspendFilter && (
          <div className="mb-4 inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">
            <svg
              className="w-4 h-4 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                clipRule="evenodd"
              />
            </svg>
            Showing customers suspended within ±{suspendFilter} day
            {suspendFilter === "1" ? "" : "s"}
            <button
              onClick={() => handleSuspendFilterChange("")}
              className="ml-2 text-blue-600 hover:text-blue-800 font-semibold"
            >
              ✕
            </button>
          </div>
        )}

        <Table header={<TableHeader headerData={customerTableData} />}>
          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <ErrorState />
          ) : customers.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {customers.map((customer, index) => (
                <CustomerTableRow
                  key={customer._id}
                  customer={customer}
                  index={(pagination.page - 1) * pagination.limit + index}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </>
          )}
        </Table>

        {!loading && !error && customers.length > 0 && (
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.total}
            limit={pagination.limit}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </>
  );
}
