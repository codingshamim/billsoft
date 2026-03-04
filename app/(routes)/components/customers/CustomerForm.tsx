"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormState, useFormStatus } from "react-dom";

import { Form } from "@/app/(routes)/components/form/Form";
import { FormInput } from "@/app/(routes)/components/form/FormInput";
import { FormSelect } from "@/app/(routes)/components/form/FormSelect";
import { FormDatePicker } from "@/app/(routes)/components/form/FormDatePicker";

import { getUsers } from "../../users/actions/user.action";
import {
  createCustomer,
  updateCustomer,
  CustomerFormState,
} from "../../customers/actions/customer.action";

interface User {
  _id: string;
  name: string;
}

function SubmitButton({ mode }: { mode: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200 
        ${
          pending
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-black hover:bg-gray-800 active:scale-95"
        }`}
    >
      {pending ? (
        <span className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          {mode === "edit" ? "Updating Customer..." : "Creating Customer..."}
        </span>
      ) : mode === "edit" ? (
        "Update Customer"
      ) : (
        "Create Customer"
      )}
    </button>
  );
}

export interface ReferredBy {
  _id: string;
  name: string;
}

export interface Customer {
  _id: string;
  name: string;
  roomNumber: string;
  phone: string;
  joinDate: string;
  suspendDate?: string | null;
  referredBy?: ReferredBy | string | null;
  collectedAmount: number;
  status: "active" | "suspended" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export default function CustomerForm({
  mode = "create",
  customer,
  role,
}: {
  mode?: "create" | "edit";
  customer?: Customer;
  role: string;
}) {
  const router = useRouter();

  // Format dates for display (YYYY-MM-DD format)
  const formatDateForInput = (dateString?: string | null) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0];
  };

  // Initial form values
  const [joinDate, setJoinDate] = useState(
    mode === "edit" ? formatDateForInput(customer?.joinDate) : "",
  );
  const [suspendDate, setSuspendDate] = useState(
    mode === "edit" ? formatDateForInput(customer?.suspendDate) : "",
  );

  // Get referredBy ID safely
  const getReferredById = () => {
    if (!customer?.referredBy) return "";
    if (typeof customer.referredBy === "string") return customer.referredBy;
    return customer.referredBy._id || "";
  };

  // Get referredBy name safely
  const getReferredByName = () => {
    if (!customer?.referredBy) return "Not assigned";
    if (typeof customer.referredBy === "string") return "Loading...";
    return customer.referredBy.name || "Not assigned";
  };

  const [selectedReferred, setSelectedReferred] = useState(
    mode === "edit" ? getReferredById() : "",
  );

  const [showNotification, setShowNotification] = useState(false);
  const [usersOptions, setUsersOptions] = useState<
    { value: string; label: string }[]
  >([{ value: "", label: "Select a person" }]);

  // Create the appropriate form action based on mode
  const formAction =
    mode === "edit" && customer
      ? updateCustomer.bind(null, customer._id)
      : createCustomer;

  const [formState, formActionWrapper] = useFormState<
    CustomerFormState,
    FormData
  >(formAction, { success: false, message: "" });

  // Fetch users for the "Referred By" select
  const fetchUsersOptions = async () => {
    try {
      const response = await getUsers({ page: 1, limit: 1000 });
      const options = response.data.map((user: User) => ({
        value: user._id,
        label: user.name,
      }));
      setUsersOptions([{ value: "", label: "Select a person" }, ...options]);
    } catch (err) {
      console.error("Failed to fetch users for select:", err);
    }
  };

  useEffect(() => {
    // Only fetch users if admin
    if (role === "admin") {
      fetchUsersOptions();
    }
  }, [role]);

  // Handle form state notifications
  useEffect(() => {
    if (formState.message) {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 5000);
    }

    if (formState.success) {
      if (mode === "create") {
        // Reset form for create mode
        setJoinDate("");
        setSuspendDate("");
        setSelectedReferred("");
      }
      // Navigate back to customers list
      setTimeout(() => {
        router.push("/customers/all");
      }, 1000);
    }
  }, [formState, router, mode]);
  console.log(role);
  return (
    <>
      {/* Notification Toast */}
      {showNotification && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg animate-slide-in-right ${
            formState.success
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="font-semibold">{formState.message}</span>
            <button
              onClick={() => setShowNotification(false)}
              className="ml-4 hover:opacity-80"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <Form
        action={formActionWrapper}
        className="bg-white mx-auto rounded-xl shadow-md p-4 md:p-8 max-w-2xl"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {mode === "edit" ? "Update Customer" : "Create New Customer"}
        </h2>

        <FormInput
          label="Name"
          type="text"
          placeholder="Enter full name"
          name="name"
          defaultValue={mode === "edit" ? customer?.name : ""}
          required
          error={formState.errors?.name?.[0]}
        />

        <FormInput
          label="Room Number"
          type="text"
          placeholder="Enter room number"
          name="roomNumber"
          defaultValue={mode === "edit" ? customer?.roomNumber : ""}
          required
          error={formState.errors?.roomNumber?.[0]}
        />

        <FormInput
          label="Phone Number"
          type="tel"
          placeholder="Enter phone number"
          name="phone"
          defaultValue={mode === "edit" ? customer?.phone : ""}
          required
          error={formState.errors?.phone?.[0]}
        />

        <FormDatePicker
          label="Join Date"
          name="joinDate"
          placeholder="Select join date"
          value={joinDate}
          onChange={setJoinDate}
          error={formState.errors?.joinDate?.[0]}
          required
        />

        <FormDatePicker
          label="Suspend Date (Optional)"
          name="suspendDate"
          placeholder="Select suspend date"
          value={suspendDate}
          onChange={setSuspendDate}
          error={formState.errors?.suspendDate?.[0]}
        />

        {/* Conditional rendering based on role */}
        {role === "admin" ? (
          <FormSelect
            label="Referred By"
            name="referred"
            options={usersOptions}
            defaultValue={selectedReferred}
            error={formState.errors?.referred?.[0]}
          />
        ) : (
          <>
            {/* Display only for non-admin users in edit mode */}
            {mode === "edit" && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Referred By
                </label>
                <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-600">
                  {getReferredByName()}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Only admins can modify this field
                </p>
              </div>
            )}
            {/* Hidden input to maintain form data structure */}
            <input type="hidden" name="referred" value="" />
          </>
        )}

        <SubmitButton mode={mode} />

        {mode === "edit" && (
          <button
            type="button"
            onClick={() => router.push("/customers/all")}
            className="w-full mt-3 py-3 px-4 rounded-lg font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-all duration-200"
          >
            Cancel
          </button>
        )}
      </Form>

      <style jsx>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
