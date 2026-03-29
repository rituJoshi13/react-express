import React, { useMemo, useState, useEffect } from "react";
import { useGetUsersQuery, useDeleteUserMutation } from "../features/apiSlice";
import { type User } from "../types/user";
import { useAppDispatch } from "../app/hooks";
import { addToast } from "../features/toastSlice";

interface UserListProps {
  onEdit: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ onEdit }) => {
  // --- Internal State ---
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Constant or could be internal state too

  const { data, isLoading, isError, error } = useGetUsersQuery(undefined);
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  // Reset page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // --- Logic ---
  const filteredUsers = useMemo(() => {
    const allUsers = (data?.data as User[]) || [];
    if (!searchTerm.trim()) return allUsers;

    const s = searchTerm.toLowerCase();
    return allUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(s) ||
        u.email.toLowerCase().includes(s) ||
        u.role.toLowerCase().includes(s),
    );
  }, [data, searchTerm]);

  const { currentItems, totalPages, startRange, endRange } = useMemo(() => {
    const total = Math.ceil(filteredUsers.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    return {
      currentItems: filteredUsers.slice(start, start + itemsPerPage),
      totalPages: total,
      startRange: start + 1,
      endRange: Math.min(currentPage * itemsPerPage, filteredUsers.length),
    };
  }, [filteredUsers, currentPage]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure?")) {
      try {
        await deleteUser(id).unwrap();
        dispatch(
          addToast({
            message: "User deleted successfully", // Must be "message"
            type: "success",
          }),
        );
      } catch (err) {
        dispatch(
          addToast({
            message: "Failed to delete user", // Must be "message"
            type: "error",
          }),
        );
      }
    }
  };

  if (isLoading)
    return (
      <div className="p-10 text-center animate-pulse text-slate-400">
        Loading users...
      </div>
    );

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* --- Internal Search Bar --- */}
      <div className="p-4 border-b border-slate-100 bg-slate-50/30">
        <div className="relative max-w-sm">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-500 text-[11px] uppercase tracking-widest font-bold border-b border-slate-100">
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>

              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {currentItems.length > 0 ? (
              currentItems.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 text-sm">
                          {user.name}
                        </p>
                        <p className="text-slate-500 text-xs">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        user.role === "admin"
                          ? "bg-purple-50 text-purple-600 border-purple-100"
                          : "bg-blue-50 text-blue-600 border-blue-100"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => onEdit(user)}
                        className="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-md"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        disabled={isDeleting}
                        className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-md disabled:opacity-30"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="py-20 text-center">
                  <div className="flex flex-col items-center justify-center">
                    {/* Icon for visual feedback */}
                    <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                      <svg
                        className="w-6 h-6 text-slate-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>

                    <p className="text-slate-900 font-semibold text-sm">
                      No results found
                    </p>
                    <p className="text-slate-400 text-xs mt-1">
                      We couldn't find anything matching "
                      <span className="font-medium text-slate-600">
                        {searchTerm}
                      </span>
                      "
                    </p>

                    {/* Clear Search Link */}
                    <button
                      onClick={() => setSearchTerm("")}
                      className="mt-4 text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline transition-all underline-offset-4"
                    >
                      Clear all filters
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* --- Numeric Pagination --- */}
      {totalPages > 1 && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Showing <span className="text-slate-900">{startRange}</span>-
            <span className="text-slate-900">{endRange}</span> of{" "}
            <span className="text-slate-900">{filteredUsers.length}</span>
          </span>

          <div className="flex items-center gap-1">
            {/* Optional: Simple Back Arrow */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-200 disabled:opacity-20 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* --- Page Numbers --- */}
            {Array.from({ length: totalPages }, (_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-[11px] font-bold transition-all duration-200 ${
                    currentPage === pageNum
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "text-slate-500 hover:bg-slate-200 hover:text-slate-700"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Optional: Simple Forward Arrow */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="p-1.5 rounded-md text-slate-400 hover:bg-slate-200 disabled:opacity-20 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
