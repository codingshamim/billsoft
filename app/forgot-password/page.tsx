"use client";
import { useState } from "react";
import { Form } from "@/app/(routes)/components/form/Form";
import { FormInput } from "@/app/(routes)/components/form/FormInput";
import SubmitButton from "@/app/(routes)/components/UI/SubmitButton";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKey, faLock, faShieldAlt } from "@fortawesome/free-solid-svg-icons";

type Step = "email" | "otp" | "reset";

export default function ForgotPasswordPage() {
  const [currentStep, setCurrentStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    otp?: string;
    newPassword?: string;
    confirmPassword?: string;
    general?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Email Step Validation
  const validateEmail = () => {
    const newErrors: typeof errors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // OTP Step Validation
  const validateOtp = () => {
    const newErrors: typeof errors = {};
    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      newErrors.otp = "Please enter the complete 6-digit code";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Password Reset Validation
  const validatePasswordReset = () => {
    const newErrors: typeof errors = {};

    if (!newPassword) {
      newErrors.newPassword = "Password is required";
    } else if (newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      newErrors.newPassword =
        "Password must contain uppercase, lowercase, and number";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Email Submit
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validateEmail()) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCurrentStep("otp");
      startResendTimer();
    } catch {
      setErrors({
        general: "Failed to send verification code. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Submit
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validateOtp()) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setCurrentStep("reset");
    } catch {
      setErrors({
        general: "Invalid verification code. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle Password Reset Submit
  const handlePasswordResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!validatePasswordReset()) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert("Password reset successful! Redirecting to login...");
    } catch {
      setErrors({
        general: "Failed to reset password. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Input Change
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }

    if (errors.otp) {
      setErrors((prev) => ({ ...prev, otp: undefined }));
    }
  };

  // Handle OTP Backspace
  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  // Handle OTP Paste
  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);

    const lastIndex = Math.min(pastedData.length, 5);
    document.getElementById(`otp-${lastIndex}`)?.focus();
  };

  // Resend Timer
  const startResendTimer = () => {
    setResendTimer(60);
    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle Resend OTP
  const handleResendOtp = async () => {
    if (resendTimer > 0) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      startResendTimer();
      setOtp(["", "", "", "", "", ""]);
    } catch {
      setErrors({ general: "Failed to resend code. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Header - Now inside the form card */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
              <FontAwesomeIcon
                icon={
                  currentStep === "email"
                    ? faKey
                    : currentStep === "otp"
                      ? faShieldAlt
                      : faLock
                }
                className="text-2xl"
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {currentStep === "email" && "Forgot Password?"}
              {currentStep === "otp" && "Verify Your Email"}
              {currentStep === "reset" && "Set New Password"}
            </h1>
            <p className="text-gray-600">
              {currentStep === "email" &&
                "Enter your email to receive a verification code"}
              {currentStep === "otp" && `We've sent a 6-digit code to ${email}`}
              {currentStep === "reset" &&
                "Create a strong password for your account"}
            </p>
          </div>

          {/* General Error Message */}
          {errors.general && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <i className="fas fa-exclamation-circle text-red-500 mt-0.5" />
              <p className="text-sm text-red-700">{errors.general}</p>
            </div>
          )}

          {/* Step 1: Email Input */}
          {currentStep === "email" && (
            <Form onSubmit={handleEmailSubmit}>
              <FormInput
                label="Email Address"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                error={errors.email}
                autoComplete="email"
                disabled={loading}
              />

              <SubmitButton loading={loading} loadingText="Sending code...">
                Send Verification Code
              </SubmitButton>
            </Form>
          )}

          {/* Step 2: OTP Input */}
          {currentStep === "otp" && (
            <Form onSubmit={handleOtpSubmit}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4 text-center">
                  Enter Verification Code
                </label>
                <div className="flex gap-2 justify-center mb-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={index === 0 ? handleOtpPaste : undefined}
                      disabled={loading}
                      className={`w-12 h-12 md:w-14 md:h-14 text-center text-xl font-bold border-2 ${
                        errors.otp ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all disabled:opacity-50`}
                    />
                  ))}
                </div>
                {errors.otp && (
                  <p className="mt-2 text-sm text-red-500 text-center">
                    {errors.otp}
                  </p>
                )}

                {/* Resend Code */}
                <div className="text-center mt-4">
                  {resendTimer > 0 ? (
                    <p className="text-sm text-gray-600">
                      Resend code in{" "}
                      <span className="font-semibold text-black">
                        {resendTimer}s
                      </span>
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={loading}
                      className="text-sm font-semibold text-black hover:underline disabled:opacity-50"
                    >
                      Resend Code
                    </button>
                  )}
                </div>
              </div>

              <SubmitButton loading={loading} loadingText="Verifying...">
                Verify Code
              </SubmitButton>

              <button
                type="button"
                onClick={() => setCurrentStep("email")}
                disabled={loading}
                className="w-full text-sm text-gray-600 hover:text-black transition-colors disabled:opacity-50"
              >
                ← Change Email Address
              </button>
            </Form>
          )}

          {/* Step 3: Reset Password */}
          {currentStep === "reset" && (
            <Form onSubmit={handlePasswordResetSubmit}>
              <FormInput
                label="New Password"
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  if (errors.newPassword) {
                    setErrors((prev) => ({ ...prev, newPassword: undefined }));
                  }
                }}
                error={errors.newPassword}
                autoComplete="new-password"
                disabled={loading}
              />

              <FormInput
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) {
                    setErrors((prev) => ({
                      ...prev,
                      confirmPassword: undefined,
                    }));
                  }
                }}
                error={errors.confirmPassword}
                autoComplete="new-password"
                disabled={loading}
              />

              {/* Password Requirements */}
              <div className="bg-gray-50 rounded-lg p-4 -mt-2">
                <p className="text-xs font-semibold text-gray-700 mb-2">
                  Password Requirements:
                </p>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li className="flex items-center gap-2">
                    <i
                      className={`fas fa-check-circle ${
                        newPassword.length >= 8
                          ? "text-green-500"
                          : "text-gray-400"
                      }`}
                    />
                    At least 8 characters
                  </li>
                  <li className="flex items-center gap-2">
                    <i
                      className={`fas fa-check-circle ${
                        /(?=.*[a-z])(?=.*[A-Z])/.test(newPassword)
                          ? "text-green-500"
                          : "text-gray-400"
                      }`}
                    />
                    Uppercase and lowercase letters
                  </li>
                  <li className="flex items-center gap-2">
                    <i
                      className={`fas fa-check-circle ${
                        /(?=.*\d)/.test(newPassword)
                          ? "text-green-500"
                          : "text-gray-400"
                      }`}
                    />
                    At least one number
                  </li>
                </ul>
              </div>

              <SubmitButton
                loading={loading}
                loadingText="Resetting password..."
              >
                Reset Password
              </SubmitButton>
            </Form>
          )}
        </div>

        {/* Back to Login */}
        <p className="text-center mt-6 text-sm text-gray-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-black hover:underline"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
