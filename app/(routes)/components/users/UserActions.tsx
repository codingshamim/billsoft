"use client";

import { useState } from "react";

import ReusableModal from "../UI/ReusableModal";
import { deleteAllUser } from "../../users/actions/user.action"; // your server action

export default function UserActions({
  onUsersDeleted,
  searchInput,
  fetchuser,
}: {
  onUsersDeleted?: () => void;
  fetchuser?: (page: number) => Promise<void>;
  searchInput: React.ReactNode;
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleConfirmDeleteAll = async () => {
    setIsDeleting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await deleteAllUser();

      if (response?.success) {
        setSuccessMessage(response.message || "All users deleted successfully");
        setDeleteModalOpen(false);
        // Notify parent component to refresh user list
        onUsersDeleted?.();
        fetchuser?.(1);
      } else {
        setError(response?.message || "Failed to delete users");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex gap-2 items-center">
      {searchInput}

      <div className="flex flex-col gap-1">
        <button
          onClick={() => setDeleteModalOpen(true)}
          disabled={isDeleting}
          className={`px-4 py-2 rounded-lg text-white transition-colors ${
            isDeleting
              ? "bg-red-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {isDeleting ? "Deleting..." : "Delete All"}
        </button>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        {successMessage && (
          <p className="text-green-600 text-sm">{successMessage}</p>
        )}
      </div>

      {/* Modal for confirming delete all */}
      <ReusableModal
        isOpen={deleteModalOpen}
        loading={isDeleting}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteAll}
        mode="delete"
        title="Delete All Users"
        message="Are you sure you want to delete all users? This action cannot be undone."
      />
    </div>
  );
}
