"use server";

import { revalidatePath } from "next/cache";
import { Customer } from "@/models/Customer";
import { z } from "zod";
import dbConnect from "@/connect/dbConnect";
import { getUserFromCookie } from "@/app/login/actions/login.action";
import { formatMongo } from "@/utils/formatMongo";

// Validation schema
const customerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  roomNumber: z.string().min(1, "Room number is required"),
  phone: z
    .string()
    .regex(/^[\d\s\-\+\(\)]+$/, "Invalid phone number format")
    .min(10, "Phone number must be at least 10 digits"),
  joinDate: z.string().min(1, "Join date is required"),
  suspendDate: z.string().optional(),
  referred: z.string().optional(),
});

export type CustomerFormState = {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    roomNumber?: string[];
    phone?: string[];
    joinDate?: string[];
    suspendDate?: string[];
    referred?: string[];
  };
  data?: {
    id: string;
    name: string;
  };
};

interface GetCustomersParams {
  page?: number;
  limit?: number;
  query?: string;
  suspend?: string; // "1" | "3" | "7" | "30"
}

export async function createCustomer(
  prevState: CustomerFormState | null,
  formData: FormData,
): Promise<CustomerFormState> {
  try {
    const user = await getUserFromCookie();

    // Extract form data
    const rawData = {
      name: formData.get("name") as string,
      roomNumber: formData.get("roomNumber") as string,
      phone: formData.get("phone") as string,
      joinDate: formData.get("joinDate") as string,
      suspendDate: formData.get("suspendDate") as string,
      referred: formData.get("referred") as string,
    };

    // Validate data
    const validationResult = customerSchema.safeParse(rawData);

    if (!validationResult.success) {
      return {
        success: false,
        message: "Validation failed. Please check your inputs.",
        errors: validationResult.error.flatten().fieldErrors,
      };
    }

    const validatedData = validationResult.data;

    // Connect to database
    await dbConnect();

    // Check for duplicate room number
    const existingCustomer = await Customer.findOne({
      roomNumber: validatedData.roomNumber,
    });

    if (existingCustomer) {
      return {
        success: false,
        message: "A customer with this room number already exists.",
        errors: {
          roomNumber: ["Room number is already taken"],
        },
      };
    }

    // Check for duplicate phone number
    const existingPhone = await Customer.findOne({
      phone: validatedData.phone,
    });

    if (existingPhone) {
      return {
        success: false,
        message: "A customer with this phone number already exists.",
        errors: {
          phone: ["Phone number is already registered"],
        },
      };
    }

    // Create new customer
    const newCustomer = await Customer.create({
      name: validatedData.name,
      roomNumber: validatedData.roomNumber,
      phone: validatedData.phone,
      joinDate: validatedData.joinDate,
      suspendDate: validatedData.suspendDate || null,
      referredBy:
        validatedData.referred === "" ? user?.id : validatedData.referred,
      collectedAmount: 0,
    });

    // Revalidate the customers page to show the new customer
    revalidatePath("/customers");

    return {
      success: true,
      message: "Customer created successfully!",
      data: {
        id: newCustomer._id.toString(),
        name: newCustomer.name,
      },
    };
  } catch (error) {
    console.error("Error creating customer:", error);

    // Handle specific MongoDB errors
    if (error instanceof Error) {
      if (error.message.includes("duplicate key")) {
        return {
          success: false,
          message: "A customer with this information already exists.",
        };
      }

      if (error.message.includes("validation")) {
        return {
          success: false,
          message: "Invalid data provided. Please check your inputs.",
        };
      }
    }

    return {
      success: false,
      message: "Failed to create customer. Please try again later.",
    };
  }
}

export async function updateCustomer(
  customerId: string,
  prevState: CustomerFormState | null,
  formData: FormData,
): Promise<CustomerFormState> {
  try {
    const user = await getUserFromCookie();
    const rawData = {
      name: formData.get("name") as string,
      roomNumber: formData.get("roomNumber") as string,
      phone: formData.get("phone") as string,
      joinDate: formData.get("joinDate") as string,
      suspendDate: formData.get("suspendDate") as string,
      referred: formData.get("referred") as string,
    };

    const validationResult = customerSchema.safeParse(rawData);

    if (!validationResult.success) {
      return {
        success: false,
        message: "Validation failed. Please check your inputs.",
        errors: validationResult.error.flatten().fieldErrors,
      };
    }

    const validatedData = validationResult.data;

    await dbConnect();

    // Check if customer exists
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return {
        success: false,
        message: "Customer not found.",
      };
    }

    // Check for duplicate room number (excluding current customer)
    const existingRoom = await Customer.findOne({
      roomNumber: validatedData.roomNumber,
      _id: { $ne: customerId },
    });

    if (existingRoom) {
      return {
        success: false,
        message: "This room number is already taken.",
        errors: {
          roomNumber: ["Room number is already taken"],
        },
      };
    }

    // Check for duplicate phone (excluding current customer)
    const existingPhone = await Customer.findOne({
      phone: validatedData.phone,
      _id: { $ne: customerId },
    });

    if (existingPhone) {
      return {
        success: false,
        message: "This phone number is already registered.",
        errors: {
          phone: ["Phone number is already registered"],
        },
      };
    }

    // Update customer
    await Customer.findByIdAndUpdate(customerId, {
      name: validatedData.name,
      roomNumber: validatedData.roomNumber,
      phone: validatedData.phone,
      joinDate: validatedData.joinDate,
      suspendDate: validatedData.suspendDate || null,
      referredBy: validatedData.referred || user?.id,
    });

    revalidatePath("/customers");
    revalidatePath("/customers/all");
    revalidatePath(`/customers/edit/${customerId}`);

    return {
      success: true,
      message: "Customer updated successfully!",
      data: {
        id: customerId,
        name: validatedData.name,
      },
    };
  } catch (error) {
    console.error("Error updating customer:", error);
    return {
      success: false,
      message: "Failed to update customer. Please try again later.",
    };
  }
}

interface CustomerWithRef {
  _id: string;
  name: string;
  roomNumber: string;
  phone: string;
  joinDate: Date;
  suspendDate?: Date;
  referredBy?: {
    _id: string;
    name: string;
  };
  collectedAmount: number;
}

export async function getCustomers({
  page = 1,
  limit = 10,
  query,
  suspend,
}: GetCustomersParams) {
  const skip = (page - 1) * limit;
  await dbConnect();
  const user = await getUserFromCookie();
  const role = user?.role;

  try {
    // Filter object
    const baseFilter: Record<string, unknown> = {};

    // Add search query if provided
    if (query) {
      const regex = new RegExp(query, "i"); // case-insensitive
      baseFilter.$or = [
        { name: regex },
        { roomNumber: regex },
        { phone: regex },
      ];
    }

    // Add suspend date filter if provided
    if (suspend) {
      // Find customers where the difference between joinDate and suspendDate equals the filter value
      const daysToMatch = parseInt(suspend);

      // We need to use MongoDB aggregation to calculate the difference
      // For now, we'll fetch all customers with suspendDate and filter in memory
      // This is a workaround - ideally use aggregation pipeline for large datasets

      const allCustomers = await Customer.find({
        ...baseFilter,
        suspendDate: { $exists: true, $ne: null },
      })
        .populate({
          path: "referredBy",
          model: "User",
          select: "name",
        })
        .lean();

      // Filter customers where (suspendDate - joinDate) = daysToMatch
      const filteredCustomers = allCustomers.filter(
        (customer: CustomerWithRef) => {
          if (!customer.suspendDate || !customer.joinDate) return false;

          const joinDate = new Date(customer.joinDate);
          const suspendDate = new Date(customer.suspendDate);

          // Calculate difference in days
          const diffTime = suspendDate.getTime() - joinDate.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          return diffDays === daysToMatch;
        },
      );

      // Apply role-based filtering
      let finalCustomers = filteredCustomers;
      if (role !== "admin") {
        finalCustomers = filteredCustomers.filter(
          (customer: CustomerWithRef) =>
            customer.referredBy?._id?.toString() === user?.id,
        );
      }

      // Apply pagination manually
      const paginatedCustomers = finalCustomers.slice(skip, skip + limit);

      return {
        data: formatMongo(paginatedCustomers) || [],
        pagination: {
          total: finalCustomers.length,
          page,
          limit,
          totalPages: Math.ceil(finalCustomers.length / limit),
        },
      };
    }

    let filter = baseFilter;

    // Apply role-based filtering
    if (role === "admin") {
      // Admin can see all customers
      const customers = await Customer.find(filter)
        .populate({
          path: "referredBy",
          model: "User",
          select: "name",
        })
        .skip(skip)
        .limit(limit)
        .lean();

      const totalCustomers = await Customer.countDocuments(filter);

      return {
        data: formatMongo(customers) || [],
        pagination: {
          total: totalCustomers,
          page,
          limit,
          totalPages: Math.ceil(totalCustomers / limit),
        },
      };
    } else {
      // Non-admin users only see their own customers
      filter = { ...baseFilter, referredBy: user?.id };

      const customers = await Customer.find(filter)
        .populate({
          path: "referredBy",
          model: "User",
          select: "name",
        })
        .skip(skip)
        .limit(limit)
        .lean();

      const totalCustomers = await Customer.countDocuments(filter);

      return {
        data: formatMongo(customers) || [],
        pagination: {
          total: totalCustomers,
          page,
          limit,
          totalPages: Math.ceil(totalCustomers / limit),
        },
      };
    }
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Failed to fetch customers");
  }
}

export async function deleteCustomer(customerId: string) {
  await dbConnect();
  try {
    await Customer.findByIdAndDelete(customerId);
    revalidatePath("/customers");
    return {
      success: true,
      message: "Customer deleted successfully",
    };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Failed to delete customer");
  }
}

export async function getCustomerById(customerId: string) {
  await dbConnect();
  try {
    const customer = await Customer.findById(customerId)
      .populate({
        path: "referredBy",
        model: "User",
        select: "name",
      })
      .lean();

    if (!customer) {
      return {
        success: false,
        message: "Customer not found",
      };
    }

    return {
      success: true,
      data: formatMongo(customer),
    };
  } catch (err) {
    if (err instanceof Error) {
      throw new Error(err.message);
    }
    throw new Error("Failed to fetch customer");
  }
}

// NEW ACTION: Update collected amount
export async function updateCollectedAmount(
  customerId: string,
  amount: number,
) {
  try {
    await dbConnect();

    // Validate amount
    if (isNaN(amount) || amount < 0) {
      return {
        success: false,
        message: "Invalid amount. Please enter a valid positive number.",
      };
    }

    // Find and update the customer
    const customer = await Customer.findById(customerId);

    if (!customer) {
      return {
        success: false,
        message: "Customer not found.",
      };
    }

    // Update the collected amount
    customer.collectedAmount = amount;
    await customer.save();

    // Revalidate the customers page
    revalidatePath("/customers");
    revalidatePath("/customers/all");

    return {
      success: true,
      message: "Collected amount updated successfully!",
      data: {
        id: customerId,
        collectedAmount: amount,
      },
    };
  } catch (error) {
    console.error("Error updating collected amount:", error);
    return {
      success: false,
      message: "Failed to update collected amount. Please try again later.",
    };
  }
}

export async function deleteAllCustomer() {
  await dbConnect();

  try {
    // Delete all users where role is NOT "admin"
    await Customer.deleteMany();

    // Revalidate cache if using Next.js App Router
    revalidatePath("/customers/all");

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
