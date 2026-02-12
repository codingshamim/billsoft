"use server";

import dbConnect from "@/connect/dbConnect";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";

// Secret key for JWT (store this in environment variables)
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function loginAction(formData: {
  email: string;
  password: string;
}) {
  try {
    const email = formData?.email.trim();
    const password = formData?.password.trim();

    if (!email || !password) {
      throw new Error("Email and password are required");
    }

    // db connection for login action
    await dbConnect();

    // Find user
    const findUser = await User.findOne({ email: email });
    if (!findUser) {
      throw new Error("Invalid email address");
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, findUser.password);
    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    // Login successful - Create JWT token with user data
    const token = await new SignJWT({
      id: findUser._id.toString(),
      email: findUser.email,
      phone: findUser.phone,
      name: findUser.name,
      role: findUser.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d") // Token expires in 7 days
      .sign(JWT_SECRET);

    // Set cookie with user data
    const cookieStore = await cookies();
    cookieStore.set("auth-token", token, {
      httpOnly: true, // Prevents JavaScript access (XSS protection)
      secure: process.env.NODE_ENV === "production", // HTTPS only in production
      sameSite: "lax", // CSRF protection
      maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
      path: "/", // Cookie available throughout the app
    });

    // Return user data (without password)
    return {
      success: true,
      user: {
        id: findUser._id.toString(),
        email: findUser.email,
        phone: findUser.phone,
        name: findUser.name,
        role: findUser.role,
      },
    };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, message: error?.message };
    }
  }
}

export async function getUserFromCookie() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth-token");

    if (!token) return null;

    // verify token
    const { payload } = await jwtVerify(token.value, JWT_SECRET);

    return {
      id: payload.id as string,
      email: payload.email as string,
      phone: payload.phone as string,
      name: payload.name as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}

// Helper function to logout (clear cookie)
export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("auth-token");
  return { success: true };
}
