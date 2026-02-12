import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";

interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  title?: string;
  role: string;
}

interface UserRowProps {
  users: User[];
  onEdit: (userId: string) => void;
  onDelete: (userId: string) => void;
  currentPage: number;
  limit: number;
}

export default function UserRow({
  users,
  onEdit,
  onDelete,
  currentPage,
  limit,
}: UserRowProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getGlobalIndex = (index: number) => {
    return (currentPage - 1) * limit + index + 1;
  };

  return (
    <>
      {users.map((user, index) => (
        <React.Fragment key={user._id}>
          {/* Desktop Table Row */}
          <tr className="hidden md:table-row hover:bg-gray-50 transition-colors">
            <td className="px-3 md:px-6 py-3 md:py-4 text-sm text-gray-900">
              {getGlobalIndex(index)}
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4">
              <div className="flex items-center">
                <div className="w-8 h-8 md:w-10 md:h-10 gradient-bg rounded-full flex items-center justify-center text-white font-semibold mr-2 md:mr-3 text-xs md:text-sm">
                  {getInitials(user.name)}
                </div>
                <p className="text-xs md:text-sm font-medium text-gray-900">
                  {user.name}
                </p>
              </div>
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-900 hidden sm:table-cell">
              {user.email}
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-900 hidden lg:table-cell">
              {user.phone}
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4 text-xs md:text-sm text-gray-900 hidden lg:table-cell">
              {user.title || "N/A"}
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4">
              <span className="px-2 md:px-3 py-1 text-xs font-semibold text-gray-800 bg-gray-100 rounded-full capitalize">
                {user.role}
              </span>
            </td>
            <td className="px-3 md:px-6 py-3 md:py-4">
              <div className="flex items-center space-x-1 md:space-x-2">
                <button
                  onClick={() => onEdit(user._id)}
                  className="p-1.5 md:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit"
                >
                  <FontAwesomeIcon
                    icon={faEdit}
                    className="fas fa-edit text-xs md:text-sm"
                  />
                </button>
                <button
                  onClick={() => onDelete(user._id)}
                  className="p-1.5 md:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <FontAwesomeIcon
                    icon={faTrash}
                    className="fas fa-trash text-xs md:text-sm"
                  />
                </button>
              </div>
            </td>
          </tr>

          {/* Mobile Card Layout */}
          <tr className="md:hidden">
            <td colSpan={7} className="p-0">
              <div className="bg-white border-b border-gray-200 p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-semibold mr-3 text-sm">
                      {getInitials(user.name)}
                    </div>
                    <div>
                      <p className="text-base font-semibold text-gray-900">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        ID: {getGlobalIndex(index)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEdit(user._id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <FontAwesomeIcon icon={faEdit} className="text-base" />
                    </button>
                    <button
                      onClick={() => onDelete(user._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <FontAwesomeIcon icon={faTrash} className="text-base" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Email:</span>
                    <span className="text-sm text-gray-900 font-medium truncate ml-2">
                      {user.email}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Phone:</span>
                    <span className="text-sm text-gray-900 font-medium">
                      {user.phone}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Title:</span>
                    <span className="text-sm text-gray-900 font-medium">
                      {user.title || "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Role:</span>
                    <span className="px-3 py-1 text-xs font-semibold text-gray-800 bg-gray-100 rounded-full capitalize">
                      {user.role}
                    </span>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </React.Fragment>
      ))}
    </>
  );
}
