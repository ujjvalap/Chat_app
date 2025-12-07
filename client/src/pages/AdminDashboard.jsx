import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [expandedUserId, setExpandedUserId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [sort, setSort] = useState("status");
  const [isLoading, setIsLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("http://localhost:5001/api/auth/admin/users", {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data.users || data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      navigate("/admin/login");
      return;
    }

    fetchUsers();

    // Connect to backend socket
    const socket = io("http://localhost:5001", {
      withCredentials: true,
      transports: ["websocket"],
    });

    // Listen for online user updates
    socket.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err);
    });

    return () => socket.disconnect();
  }, []);

  const deleteUser = async (id) => {
    try {
      const res = await fetch(`http://localhost:5001/api/auth/admin/users/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete user");
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleBanUser = async (id, isBanned) => {
    try {
      const res = await fetch(`http://localhost:5001/api/auth/admin/ban/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ banned: !isBanned }),
      });
      if (!res.ok) throw new Error("Failed to update ban status");
      fetchUsers();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredUsers = users
    .filter((u) => (activeTab === "online" ? onlineUsers.includes(u._id) : true))
    .filter((u) =>
      u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "status") {
        const aOnline = onlineUsers.includes(a._id);
        const bOnline = onlineUsers.includes(b._id);
        return aOnline === bOnline ? 0 : aOnline ? -1 : 1;
      }
      return a.fullName?.localeCompare(b.fullName);
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-4xl font-bold text-gray-800">Admin Dashboard</h1>
          <button
            onClick={fetchUsers}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          >
            🔄 Refresh
          </button>
        </div>

        {error && (
          <p className="text-red-600 bg-red-100 text-center py-2 rounded mb-4">{error}</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Users", value: users.length, color: "blue" },
            { label: "Online Users", value: onlineUsers.length, color: "green" },
            { label: "Banned Users", value: users.filter((u) => u.banned).length, color: "yellow" },
            { label: "Active Accounts", value: users.filter((u) => !u.banned).length, color: "purple" },
          ].map(({ label, value, color }) => (
            <div key={label} className={`bg-${color}-100 text-${color}-800 p-4 rounded-xl text-center`}>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm">{label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
          <div className="flex gap-2">
            {["all", "online"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg ${
                  activeTab === tab
                    ? tab === "online"
                      ? "bg-green-600 text-white"
                      : "bg-blue-600 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {tab === "all" ? "All Users" : "Online Only"}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="status">Sort by Status</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {isLoading ? (
          <p className="text-center text-gray-500">Loading users...</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-center">
              <thead className="bg-gray-100 text-gray-700 font-semibold">
                <tr>
                  <th className="py-3">Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Ban</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="cursor-pointer text-blue-600 hover:underline">
                          {user.fullName}
                        </td>
                        <td>{user.email}</td>
                        <td>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              onlineUsers.includes(user._id)
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-200 text-gray-600"
                            }`}
                          >
                            {onlineUsers.includes(user._id) ? "Online" : "Offline"}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => toggleBanUser(user._id, user.banned)}
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              user.banned
                                ? "bg-red-100 text-red-700 hover:bg-red-200"
                                : "bg-green-100 text-green-700 hover:bg-green-200"
                            }`}
                          >
                            {user.banned ? "Unban" : "Ban"}
                          </button>
                        </td>
                        <td>
                          <button
                            onClick={() => deleteUser(user._id)}
                            className="text-red-600 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </motion.tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="p-6 text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
