"use client";

import { useState, useEffect } from "react";

import { toast } from "react-hot-toast";
import { updateCollectedAmount } from "../../customers/actions/customer.action";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";

interface CollectedAmountInputProps {
  customerId: string;
  initialAmount: number;
}

export default function CollectedAmountInput({
  customerId,
  initialAmount,
}: CollectedAmountInputProps) {
  const [amount, setAmount] = useState(initialAmount);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [tempAmount, setTempAmount] = useState(initialAmount.toString());

  useEffect(() => {
    setAmount(initialAmount);
    setTempAmount(initialAmount.toString());
  }, [initialAmount]);

  const handleSave = async () => {
    const numAmount = parseFloat(tempAmount);

    if (isNaN(numAmount) || numAmount < 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    setIsSaving(true);

    try {
      const result = await updateCollectedAmount(customerId, numAmount);

      if (result.success) {
        setAmount(numAmount);
        setIsEditing(false);
        toast.success(result.message);
      } else {
        toast.error(result.message);
        setTempAmount(amount.toString());
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error("Failed to update amount");
        setTempAmount(amount.toString());
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setTempAmount(amount.toString());
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  if (!isEditing) {
    return (
      <div className="flex items-center gap-2">
        <span className="font-semibold text-green-600">
          ${amount.toFixed(2)}
        </span>
        <button
          onClick={() => setIsEditing(true)}
          className="text-xs px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          <FontAwesomeIcon icon={faEdit} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 ">
      <div className="relative">
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500">
          $
        </span>
        <input
          type="number"
          value={tempAmount}
          onChange={(e) => setTempAmount(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-24 pl-6 pr-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          step="0.01"
          min="0"
          autoFocus
          disabled={isSaving}
        />
      </div>
      <button
        onClick={handleSave}
        disabled={isSaving}
        className="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSaving ? "..." : "Save"}
      </button>
      <button
        onClick={handleCancel}
        disabled={isSaving}
        className="text-xs px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Cancel
      </button>
    </div>
  );
}
