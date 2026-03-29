import React, { useEffect, useState } from "react";
import {
  useCreateUserMutation,
  useUpdateUserMutation,
} from "../features/apiSlice";
import { type User } from "../types/user";
import { useAppDispatch } from "../app/hooks";
import { addToast } from "../features/toastSlice";
interface UserFormProps {
  editingUser: User | null;
  onClear: () => void;
}

const AddUser: React.FC<UserFormProps> = ({ editingUser, onClear }) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<User["role"]>("user");

  const [createUser, { isLoading: isCreating }] = useCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

  const isSubmitting = isCreating || isUpdating;
  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("user");
    onClear();
  };
  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setRole(editingUser.role);
    } else {
      resetForm();
    }
  }, [editingUser]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const userData = { name, email, role };
    if (isSubmitting) return;
    try {
      if (editingUser) {
        await updateUser({
          id: editingUser._id,
          body: userData,
        } as any).unwrap();

        // Toast for Update
        dispatch(
          addToast({
            message: `User "${name}" updated successfully`,
            type: "success",
          }),
        );
      } else {
        await createUser(userData).unwrap();

        // Toast for Create
        dispatch(
          addToast({
            message: `User "${name}" created successfully`,
            type: "success",
          }),
        );
      }

      onClear();
      resetForm();
    } catch (err) {
      console.error("API Error:", err);

      // Toast for Error
      dispatch(
        addToast({
          message: "Failed to save user. Please check your connection.",
          type: "error",
        }),
      );
    }
  };

  return (
    <div className="relative group">
      {/* Decorative Gradient Glow */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>

      <form
        onSubmit={handleSubmit}
        className="relative bg-white border border-slate-200 p-4 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-6"
      >
        {/* Profile Initial Circle */}
        <div className="hidden lg:flex w-12 h-12 rounded-full bg-slate-50 border-2 border-slate-100 items-center justify-center shrink-0">
          <span className="text-slate-400 font-bold text-lg">
            {name ? name.charAt(0).toUpperCase() : "?"}
          </span>
        </div>

        {/* Name Input Group */}
        <div className="flex-1 w-full space-y-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white rounded-xl px-4 py-2 text-sm font-semibold transition-all outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Email Input Group */}
        <div className="flex-1 w-full space-y-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Work Email
          </label>
          <input
            type="email"
            placeholder="john@company.com"
            className="w-full bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white rounded-xl px-4 py-2 text-sm font-semibold transition-all outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Role Select Group */}
        <div className="w-full md:w-32 space-y-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">
            Access
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="w-full bg-slate-50 border border-transparent focus:border-indigo-500 focus:bg-white rounded-xl px-3 py-2 text-sm font-bold text-slate-700 outline-none appearance-none cursor-pointer"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Actions Group */}
        <div className="flex items-center gap-3 pt-4 md:pt-0">
          {editingUser && (
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2.5 px-4 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${
              isSubmitting
                ? "bg-indigo-400 cursor-not-allowed text-white/70"
                : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100"
            }`}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                {editingUser ? "Updating..." : "Saving..."}
              </>
            ) : editingUser ? (
              "Update User"
            ) : (
              "Add User"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddUser;
