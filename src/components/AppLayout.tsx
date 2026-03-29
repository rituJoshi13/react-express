// components/AppLayout.tsx
import React from "react";
import { ToastContainer } from "./ToastContainer";
import { useAppSelector, useAppDispatch } from "../app/hooks"; // Import your hooks
import { logout, reset } from "../features/authSlice"; // Import actions
import { Link, useNavigate } from "react-router-dom";
import UpdatePasswordModal from "./UpdatePasswordModal.tsx";

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased">
      <ToastContainer />
      <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo Section */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-lg">
              <span className="text-white font-bold text-xs tracking-tighter">
                MU
              </span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              Manage<span className="text-indigo-600">Users</span>
            </span>
          </Link>

          {/* User Section */}
          <div className="flex gap-6 items-center">
            {user ? (
              <>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-bold text-slate-700">
                    {user.email}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-indigo-500 font-bold">
                    {user.role}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100"
              >
                Sign In
              </Link>
            )}
            <div className="h-8 w-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-500">
              {user ? user.email.charAt(0).toUpperCase() : "?"}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {user?.isTemp ? <UpdatePasswordModal /> : children}
      </main>
    </div>
  );
};

export default AppLayout;
