"use client";
import { useEffect, useState } from "react";
import Table from "@/app/(routes)/components/table/Table";
import TableHeader from "@/app/(routes)/components/table/TableHeader";
import PageTitle from "@/app/(routes)/components/UI/PageTitle";
import usersTableData from "@/data/users-table-data";
import Pagination from "../../components/table/Pagination";
import UserRow from "../../components/users/UserRow";
import { deleteUser, getUsers } from "../../users/actions/user.action";
import ReusableModal from "../../components/UI/ReusableModal";
import { useRouter } from "next/navigation";

import UserActions from "../../components/users/UserActions";
import SearchBox from "../../components/topbar/SearchBox";

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  title?: string;
  role: string;
}

interface PaginationData {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export default function Page() {
  const [userConfirmModal, setUserConfirmModal] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const router = useRouter();
  const [pagination, setPagination] = useState<PaginationData>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });
  const [userDeleteLoading, setUserDeleteLoading] = useState(false);
  const fetchUsers = async (page: number, query?: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await getUsers({ page, limit: 10, query });

      setUsers(response.data);
      setPagination(response.pagination);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to load users";
      setError(errorMessage);
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };
  const handleSearch = (query: string) => {
    fetchUsers(1, query); // fetch first page with search query
  };

  // Initial load
  useEffect(() => {
    fetchUsers(1);
  }, []);

  const handlePageChange = (page: number) => {
    fetchUsers(page);
  };

  const handleRetry = () => {
    fetchUsers(pagination.page);
  };

  const handleDelete = async (userId: string) => {
    setUserConfirmModal(true);
    setUserId(userId);
  };

  const handleEdit = (userId: string) => {
    router.push(`/users/edit/${userId}`);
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
          <td className="hidden sm:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-40"></div>
          </td>
          <td className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="hidden lg:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-4 bg-gray-200 rounded w-32"></div>
          </td>
          <td className="hidden md:table-cell px-3 md:px-6 py-3 md:py-4">
            <div className="h-6 bg-gray-200 rounded-full w-24"></div>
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
            Failed to Load Users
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
            No Users Found
          </h3>
          <p className="text-sm text-gray-600">
            Get started by creating your first user.
          </p>
        </div>
      </td>
    </tr>
  );
  const handleDeleteUser = async () => {
    try {
      setUserDeleteLoading(true);
      const response = await deleteUser(userId!);
      if (response?.success) {
        setUserConfirmModal(false);
        fetchUsers(pagination.page);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete user");
    } finally {
      setUserDeleteLoading(false);
    }
  };
  return (
    <>
      <ReusableModal
        isOpen={userConfirmModal}
        loading={userDeleteLoading}
        onClose={() => setUserConfirmModal(false)}
        mode="delete"
        onConfirm={handleDeleteUser}
        title="Delete User"
        message="Are you sure you want to delete this user?"
      />
      <div className="p-4 md:p-8">
        <PageTitle title="All Users">
          Here you can view and manage all users in the system.
        </PageTitle>
        <UserActions
          fetchuser={fetchUsers}
          searchInput={<SearchBox onSearch={handleSearch} />}
        />
        <Table header={<TableHeader headerData={usersTableData} />}>
          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <ErrorState />
          ) : users.length === 0 ? (
            <EmptyState />
          ) : (
            <UserRow
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
              currentPage={pagination.page}
              limit={pagination.limit}
            />
          )}
        </Table>

        {!loading && !error && users.length > 0 && (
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
