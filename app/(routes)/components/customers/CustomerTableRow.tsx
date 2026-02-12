import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SendWhatsappMessageButton from "./SendWhatsappMessageButton";
import CollectedAmountInput from "./CollectedAmountInput";
import Link from "next/link";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import CustomerOpenMessageModalButton from "./CustomerOpenMessageModalButton";

export interface Customer {
  _id: string;
  name: string;
  roomNumber: string;
  phone: string;
  joinDate: string;
  suspendDate?: string | null;
  referredBy?: { name: string };
  collectedAmount: number;
  status: "active" | "suspended" | "inactive";
  createdAt: string;
  updatedAt: string;
  __v: number;
  isSuspended: boolean;
}

interface CustomerTableRowProps {
  customer: Customer;
  index: number;
  onEdit: (customerId: string) => void;
  onDelete: (customerId: string) => void;
}

export default function CustomerTableRow({
  customer,
  index,
  onEdit,
  onDelete,
}: CustomerTableRowProps) {
  // Get initials from name
  const getInitials = (name: string) => {
    const names = name.split(" ");
    return names
      .map((n) => n[0].toUpperCase())
      .join("")
      .slice(0, 2);
  };

  // Check if join date and suspend date are the same (same day)
  const isSameDate = () => {
    if (!customer.suspendDate) return false;

    const joinDate = new Date(customer.joinDate);
    const suspendDate = new Date(customer.suspendDate);

    return (
      joinDate.getFullYear() === suspendDate.getFullYear() &&
      joinDate.getMonth() === suspendDate.getMonth() &&
      joinDate.getDate() === suspendDate.getDate()
    );
  };

  const showCollectedAmount = isSameDate();
  const message = `Dear ${customer?.name},

We hope you are doing well. This is to inform you that your WiFi package will renew on ${customer?.suspendDate}, which is in 2 days.
Kindly complete your payment before the due date to ensure uninterrupted internet service.

Thank you for staying with us.`;

  return (
    <>
      {/* Desktop Table Row */}
      <tr className="border-b hover:bg-gray-50 transition-colors hidden md:table-row">
        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          {index + 1}
        </td>
        <td className="px-3 md:px-6 py-3 md:py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br bg-black flex items-center justify-center text-white text-xs md:text-sm font-semibold">
              {getInitials(customer.name)}
            </div>
            <div className="font-medium text-gray-900 text-sm md:text-base">
              {customer.name}
            </div>
          </div>
        </td>
        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          {customer.roomNumber}
        </td>
        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          {new Date(customer.joinDate).toLocaleDateString()}
        </td>
        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          {customer.suspendDate ? (
            <span>{new Date(customer.suspendDate).toLocaleDateString()}</span>
          ) : (
            <span className="text-gray-400">—</span>
          )}
        </td>
        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          {customer.referredBy?.name || "—"}
        </td>

        <td className="px-3 md:px-6 py-3 md:py-4 text-sm whitespace-nowrap">
          <div className="flex gap-1 md:gap-2 justify-center">
            {showCollectedAmount && (
              <CollectedAmountInput
                customerId={customer._id}
                initialAmount={customer.collectedAmount}
              />
            )}
            <Link
              href={`https://wa.me/966${customer?.phone}?text=${encodeURIComponent(message)}`}
              className="p-1.5 md:p-2 text-green-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Whatsapp"
            >
              <FontAwesomeIcon
                icon={faWhatsapp}
                className="w-3 h-3 md:w-4 md:h-4"
              />
            </Link>
            <CustomerOpenMessageModalButton phone={customer?.phone} />
            <button
              onClick={() => onEdit(customer._id)}
              className="p-1.5 md:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit"
            >
              <FontAwesomeIcon
                icon={faEdit}
                className="w-3 h-3 md:w-4 md:h-4"
              />
            </button>

            <button
              onClick={() => onDelete(customer._id)}
              className="p-1.5 md:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <FontAwesomeIcon
                icon={faTrash}
                className="w-3 h-3 md:w-4 md:h-4"
              />
            </button>
          </div>
        </td>
      </tr>

      {/* Mobile Card Layout */}
      <div className="md:hidden border rounded-lg p-4 mb-3 bg-white shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white text-sm font-semibold">
              {getInitials(customer.name)}
            </div>
            <div>
              <div className="font-medium text-gray-900">{customer.name}</div>
              <div className="text-xs text-gray-500">ID: {index + 1}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <SendWhatsappMessageButton />
            <button
              onClick={() => onEdit(customer._id)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit"
            >
              <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(customer._id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
            >
              <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Room:</span>
            <span className="font-medium">{customer.roomNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Check-in:</span>
            <span className="font-medium">
              {new Date(customer.joinDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Check-out:</span>
            <span className="font-medium">
              {customer.suspendDate ? (
                <span>
                  {new Date(customer.suspendDate).toLocaleDateString()}
                </span>
              ) : (
                <span className="text-gray-400">—</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Booked By:</span>
            <span className="font-medium">
              {customer.referredBy?.name || "—"}
            </span>
          </div>
          {showCollectedAmount && (
            <div className="flex justify-between items-center pt-2 border-t mt-2">
              <span className="text-gray-600">Collected Amount:</span>
              <CollectedAmountInput
                customerId={customer._id}
                initialAmount={customer.collectedAmount}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
