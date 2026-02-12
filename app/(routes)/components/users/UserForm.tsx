"use client";

import { Form } from "@/app/(routes)/components/form/Form";
import { FormInput } from "@/app/(routes)/components/form/FormInput";
import { FormSelect } from "@/app/(routes)/components/form/FormSelect";
import SubmitButton from "@/app/(routes)/components/UI/SubmitButton";
import { createUser } from "./actions/user.create.action";
import { updateUserById } from "../../users/actions/user.action";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

interface UserDetails {
  _id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  role: string;
}

interface UserFormProps {
  mode?: "create" | "edit" | "profile";
  userDetails?: UserDetails;
}

export default function UserForm({
  mode = "create",
  userDetails,
}: UserFormProps) {
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [generalError, setGeneralError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const router = useRouter();

  const roleOptions = [
    { value: "", label: "Select a role" },
    { value: "admin", label: "Admin" },
    { value: "moderator", label: "Moderator" },
    { value: "user", label: "User" },
  ];

  const getFieldError = (fieldName: string): string | undefined => {
    return errors[fieldName]?.[0];
  };

  // --------------------------
  // CREATE USER HANDLER
  // -------------------------p-
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors({});
    setGeneralError("");
    setSuccessMessage("");

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        const response = await createUser(formData);

        if (response.success) {
          setSuccessMessage(response.message);
          // redirect after a short delay
          setTimeout(() => router.push("/users/all"), 500);
        } else {
          if (response.errors) setErrors(response.errors);
          else setGeneralError(response.message);
        }
      } catch (error) {
        setGeneralError("An unexpected error occurred. Please try again.");
        console.error("Form submission error:", error);
      }
    });
  };

  // --------------------------
  // EDIT USER HANDLER
  // --------------------------
  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors({});
    setGeneralError("");
    setSuccessMessage("");

    const formData = new FormData(e.currentTarget);
    const data: {
      name: string;
      email: string;
      phone: string;
      title: string;
      role: string;
    } = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      title: formData.get("title") as string,
      role: formData.get("role") as string,
    };

    if (!userDetails?._id) {
      setGeneralError("User ID is missing");
      return;
    }

    startTransition(async () => {
      try {
        const response = await updateUserById(userDetails._id, data);

        if (response?.success) {
          setSuccessMessage(response.message);
          // redirect after a short delay
          setTimeout(() => router.push("/users/all"), 500);
        } else {
          setGeneralError(response?.message || "Failed to update user");
        }
      } catch (err) {
        setGeneralError(
          err instanceof Error ? err.message : "Failed to update user",
        );
      }
    });
  };

  return (
    <div className="w-full">
      <Form
        className="bg-white rounded-xl shadow-md p-4 md:p-8 max-w-2xl mx-auto"
        onSubmit={mode === "create" ? handleSubmit : handleEdit}
      >
        {/* Success Message */}
        {successMessage && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
            {successMessage}
          </div>
        )}

        {/* General Error Message */}
        {generalError && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
            {generalError}
          </div>
        )}

        {/* Form Fields */}
        <FormInput
          label="Name"
          type="text"
          placeholder="Enter full name"
          name="name"
          defaultValue={userDetails?.name || ""}
          error={getFieldError("name")}
          required
        />

        <FormInput
          label="Email"
          type="email"
          placeholder="Enter email address"
          name="email"
          defaultValue={userDetails?.email || ""}
          error={getFieldError("email")}
          required
        />

        <FormInput
          label="Phone Number"
          type="tel"
          placeholder="Enter phone number"
          name="phone"
          defaultValue={userDetails?.phone || ""}
          error={getFieldError("phone")}
          required
        />

        <FormInput
          label="Title"
          type="text"
          placeholder="Enter title"
          name="title"
          defaultValue={userDetails?.title || ""}
          error={getFieldError("title")}
          required
        />

        {mode === "create" && (
          <FormInput
            label="Password"
            type="password"
            placeholder="Enter password"
            name="password"
            error={getFieldError("password")}
            required
          />
        )}

        <FormSelect
          label="Role"
          options={roleOptions}
          name="role"
          defaultValue={userDetails?.role || ""}
          error={getFieldError("role")}
          required
        />

        <SubmitButton loading={isPending}>
          {mode === "create"
            ? isPending
              ? "Creating User..."
              : "Create User"
            : isPending
              ? "Updating User..."
              : "Update User"}
        </SubmitButton>
      </Form>
    </div>
  );
}
