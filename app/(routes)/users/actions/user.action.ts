"use server";

import { getUserFromCookie } from "@/app/login/actions/login.action";
import dbConnect from "@/connect/dbConnect";
import { User } from "@/models/User";
import { formatMongo } from "@/utils/formatMongo";
import { revalidatePath } from "next/cache";

interface GetUsersParams {
  page?: number;
  limit?: number;
  query?: string;
}

async function getUsers({ page = 1, limit = 10, query }: GetUsersParams) {
  const skip = (page - 1) * limit;
  await dbConnect();
  const user = await getUserFromCookie();
  // Filter object
  const filter: Record<string, unknown> = {};

  if (query) {
    const regex = new RegExp(query, "i"); // case-insensitive
    filter.$or = [{ name: regex }, { title: regex }, { email: regex }];
  }

  const users = await User.find({
    ...filter,
    _id: { $ne: user?.id }, // skip this user
  })
    .select("-password") // exclude password
    .skip(skip)
    .limit(limit)
    .lean();

  const totalUsers = await User.countDocuments(filter);

  return {
    data: formatMongo(users),
    pagination: {
      total: totalUsers,
      page,
      limit,
      totalPages: Math.ceil(totalUsers / limit),
    },
  };
}

async function deleteUser(userId: string) {
  await dbConnect();

  try {
    // Find the user first
    const user = await User.findById(userId);
    if (!user) {
      return { success: false, message: "User not found" };
    }

    // Prevent deletion if role is admin
    if (user.role === "admin") {
      return { success: false, message: "Cannot delete admin users" };
    }

    // Delete the user
    await User.findByIdAndDelete(userId);
    revalidatePath("/users/all");

    return { success: true, message: "User deleted successfully" };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Unknown error occurred while deleting the user");
  }
}
async function getUserById(userId: string) {
  await dbConnect();
  try {
    const user = await User.findById(userId).select("-password").lean();
    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }
    return {
      success: true,
      data: formatMongo(user),
    };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err?.message);
    }
  }
}

async function updateUserById(
  userId: string,
  userData: {
    name: string;
    email: string;
    phone: string;
    title: string;
    role: string;
  },
) {
  await dbConnect();
  try {
    await User.updateOne({ _id: userId }, userData);
    revalidatePath("/users/all");
    return {
      success: true,
      message: "User updated successfully",
    };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err?.message);
    }
  }
}

async function deleteAllUser() {
  await dbConnect();

  try {
    // Delete all users where role is NOT "admin"
    await User.deleteMany({ role: { $ne: "admin" } });

    // Revalidate cache if using Next.js App Router
    revalidatePath("/users/all");

    return {
      success: true,
      message: "All non-admin users deleted successfully",
    };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Unknown error occurred while deleting users");
  }
}

export { getUsers, deleteUser, getUserById, updateUserById, deleteAllUser };
