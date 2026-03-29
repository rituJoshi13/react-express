import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { updatePassword } from "../features/authSlice";
import { addToast } from "../features/toastSlice";
import { Lock, ShieldCheck, Eye, EyeOff, CheckCircle2 } from "lucide-react"; // Optional: npm i lucide-react

const UpdatePasswordModal = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading } = useAppSelector((state) => state.auth);
  const [showPass, setShowPass] = useState(false);

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Simple Strength Logic
  const isStrong = formData.newPassword.length >= 8;
  const matches =
    formData.newPassword === formData.confirmPassword &&
    formData.newPassword !== "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!matches) {
      return dispatch(
        addToast({ message: "Passwords do not match", type: "error" }),
      );
    }

    try {
      await dispatch(
        updatePassword({
          oldPassword: formData.oldPassword,
          newPassword: formData.newPassword,
        }),
      ).unwrap();
      dispatch(
        addToast({
          message: "Security updated successfully!",
          type: "success",
        }),
      );
    } catch (err: any) {
      dispatch(addToast({ message: err || "Update failed", type: "error" }));
    }
  };

  return (
    <div className="flex items-center justify-center py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all">
        {/* Header Section */}
        <div className="bg-indigo-600 p-8 text-white text-center relative">
          <div className="absolute top-4 right-4 opacity-20">
            <ShieldCheck size={80} />
          </div>
          <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Lock className="text-white" size={28} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Secure Your Account
          </h2>
          <p className="text-indigo-100 text-sm mt-1 opacity-90">
            Welcome, {user?.name?.split(" ")[0]}. Please set your permanent
            password.
          </p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {/* Current Password */}
          <div className="space-y-1">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">
              Current Temporary Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
              onChange={(e) =>
                setFormData({ ...formData, oldPassword: e.target.value })
              }
            />
          </div>

          <hr className="border-slate-100" />

          {/* New Password */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">
                New Secure Password
              </label>
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-indigo-500 hover:text-indigo-700 transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <input
              type={showPass ? "text" : "password"}
              required
              placeholder="Minimum 8 characters"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
              onChange={(e) =>
                setFormData({ ...formData, newPassword: e.target.value })
              }
            />
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-[11px] font-black uppercase tracking-wider text-slate-400 ml-1">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required
                placeholder="Re-type new password"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
              />
              {matches && (
                <CheckCircle2
                  className="absolute right-3 top-3.5 text-emerald-500"
                  size={20}
                />
              )}
            </div>
          </div>

          {/* Visual Indicators */}
          <div className="flex gap-2 pt-2">
            <div
              className={`h-1.5 flex-1 rounded-full transition-colors ${formData.newPassword.length > 0 ? (isStrong ? "bg-emerald-400" : "bg-amber-400") : "bg-slate-100"}`}
            />
            <div
              className={`h-1.5 flex-1 rounded-full transition-colors ${isStrong ? "bg-emerald-400" : "bg-slate-100"}`}
            />
            <div
              className={`h-1.5 flex-1 rounded-full transition-colors ${matches && isStrong ? "bg-emerald-400" : "bg-slate-100"}`}
            />
          </div>

          <button
            disabled={isLoading || !matches || !isStrong}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-50 disabled:shadow-none disabled:active:scale-100 mt-4 flex items-center justify-center gap-2"
          >
            {isLoading
              ? "Saving Security Changes..."
              : "Update & Access Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdatePasswordModal;
