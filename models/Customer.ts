import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email address",
      ],
    },
    roomNumber: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true,
      index: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      index: true,
    },
    joinDate: {
      type: String,
      required: [true, "Join date is required"],
    },
    suspendDate: {
      type: String,
      default: null,
    },
    referredBy: {
      type: String,
      required: true,
    },
    collectedAmount: {
      type: Number,
      default: 0,
      min: [0, "Collected amount cannot be negative"],
    },
    status: {
      type: String,
      enum: ["active", "suspended", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Indexes for better query performance
customerSchema.index({ name: 1 });
customerSchema.index({ createdAt: -1 });

// Virtual for checking if customer is currently suspended
customerSchema.virtual("isSuspended").get(function () {
  if (!this.suspendDate) return false;
  const suspendDate = new Date(this.suspendDate);
  return suspendDate <= new Date();
});

// Pre-save middleware to update status based on suspend date
customerSchema.pre("save", async function () {
  if (this.suspendDate) {
    const suspendDate = new Date(this.suspendDate);
    if (suspendDate <= new Date()) {
      this.status = "suspended";
    }
  }
});

export const Customer =
  mongoose.models.Customer || mongoose.model("Customer", customerSchema);
