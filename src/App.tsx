import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

// Components
import AddUser from "./components/AddUser";
import UserList from "./components/UserList";
import Layout from "./components/AppLayout";
import Login from "./components/auth/login"; // Make sure path is correct

// Types & Hooks
import { type User } from "./types/user";
import { useAppSelector } from "./app/hooks";

function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Grab the auth state to decide what to show
  const { user } = useAppSelector((state) => state.auth);

  return (
    <Router>
      <Layout>
        <Routes>
          {/* Main Dashboard Route */}
          <Route
            path="/"
            element={
              user ? (
                <div className="flex flex-col gap-8 max-w-4xl mx-auto w-full">
                  {/* AddUser Section */}
                  <AddUser
                    editingUser={selectedUser}
                    onClear={() => setSelectedUser(null)}
                  />

                  {/* UserList Section */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <UserList onEdit={setSelectedUser} />
                  </div>
                </div>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Login Route */}
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" replace />}
          />

          {/* Fallback for 404s */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
