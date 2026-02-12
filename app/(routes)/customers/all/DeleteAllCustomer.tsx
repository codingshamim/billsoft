"use client";

import { useState } from "react";

import ReusableModal from "../../components/UI/ReusableModal";
import { deleteAllCustomer } from "../actions/customer.action";
import { useRouter } from "next/navigation";

export default function DeleteAllCustomerButton({
  onCustomersDeleted,
}: {
  onCustomersDeleted?: () => void;
}) {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleConfirmDeleteAll = async () => {
    setIsDeleting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await deleteAllCustomer();

      if (response?.success) {
        setSuccessMessage(
          response.message || "All customers deleted successfully",
        );
        router.refresh();
        setDeleteModalOpen(false);
        onCustomersDeleted?.(); // optional callback to refresh list
      } else {
        setError(response?.message || "Failed to delete customers");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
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
        {isDeleting ? "Deleting..." : "Delete All Customers"}
      </button>

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {successMessage && (
        <p className="text-green-600 text-sm">{successMessage}</p>
      )}

      {/* Modal for confirming delete all */}
      <ReusableModal
        isOpen={deleteModalOpen}
        loading={isDeleting}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteAll}
        mode="delete"
        title="Delete All Customers"
        message="Are you sure you want to delete all customers? This action cannot be undone."
      />
    </div>
  );
}
