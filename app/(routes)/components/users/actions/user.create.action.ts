"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { User } from "@/models/User";
import dbConnect from "@/connect/dbConnect";
import { getUserFromCookie } from "@/app/login/actions/login.action";

// Import these from your actual paths
// import { dbConnect } from "@/lib/db/dbConnect";
// import User from "@/models/User";

// Validation schema
const createUserSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  email: z.string().email("Invalid email address").toLowerCase().trim(),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must not exceed 15 digits")
    .regex(/^[0-9+\-\s()]+$/, "Invalid phone number format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// Response type
type ActionResponse<T = null> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
};

async function createUser(
  formData: FormData,
): Promise<ActionResponse<{ userId: string }>> {
  try {
    const user = await getUserFromCookie();
    if (!user || user.role !== "admin") {
      return {
        success: false,
        message: "Unauthorized: Admin access required",
      };
    }
    // Extract and validate form data
    const rawData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      password: formData.get("password") as string,
      role: formData.get("role") as string,
      title: formData.get("title") as string,
    };

    // Validate with Zod
    const validationResult = createUserSchema.safeParse(rawData);

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: "Validation failed",
        errors: errors as Record<string, string[]>,
      };
    }

    const validatedData = validationResult.data;

    // Connect to database
    await dbConnect();

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email: validatedData.email }, { phone: validatedData.phone }],
    });

    if (existingUser) {
      return {
        success: false,
        message:
          existingUser.email === validatedData.email
            ? "User with this email already exists"
            : "User with this phone number already exists",
      };
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(
      validatedData.password,
      saltRounds,
    );

    // Create user
    const newUser = await User.create({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      password: hashedPassword,
      title: rawData.title,
      role: rawData.role,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Revalidate relevant paths
    revalidatePath("/users");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "User created successfully",
      data: { userId: newUser._id.toString() },
    };
  } catch (error) {
    console.error("Error creating user:", error);

    // Handle specific MongoDB errors
    if (error instanceof Error) {
      // Duplicate key error (MongoDB error code 11000)
      if ("code" in error && error.code === 11000) {
        return {
          success: false,
          message: "User with this email or phone already exists",
        };
      }

      return {
        success: false,
        message: error.message || "Failed to create user",
      };
    }

    return {
      success: false,
      message: "An unexpected error occurred",
    };
  }
}

export { createUser };
