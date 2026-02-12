"use client";
import { useState } from "react";
import { Form } from "@/app/(routes)/components/form/Form";
import { FormInput } from "@/app/(routes)/components/form/FormInput";
import SubmitButton from "@/app/(routes)/components/UI/SubmitButton";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationCircle, faLock } from "@fortawesome/free-solid-svg-icons";
import { loginAction } from "./actions/login.action";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate API call

      const response = await loginAction({
        email: formData?.email,
        password: formData?.password,
      });
      if (response?.success) {
        router.push("/");
      } else {
        setErrors({ general: response?.message });
      }
    } catch (err) {
      if (err instanceof Error) {
        if (err?.message === "Invalid email address") {
          setErrors({ email: err.message });
        } else if (err?.message === "Invalid password") {
          setErrors({ password: err.message });
        } else {
          setErrors({ general: err.message });
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* General Error Message */}
          {errors.general && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <FontAwesomeIcon
                icon={faExclamationCircle}
                className="text-red-500 mt-0.5"
              />
              <p className="text-sm text-red-700">{errors.general}</p>
            </div>
          )}

          <Form onSubmit={handleSubmit}>
            {/* Logo/Header Section */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                <FontAwesomeIcon
                  icon={faLock}
                  className="fas fa-lock text-2xl"
                />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-600">
                Sign in to your account to continue
              </p>
            </div>
            <FormInput
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="email"
              disabled={loading}
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="current-password"
              disabled={loading}
            />

            {/* Forgot Password Link
            <div className="flex justify-end -mt-2">
              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-black hover:underline transition-all"
              >
                Forgot Password?
              </Link>
            </div> */}

            <SubmitButton loading={loading} loadingText="Signing in...">
              Sign In
            </SubmitButton>
          </Form>
        </div>
      </div>
    </div>
  );
}
