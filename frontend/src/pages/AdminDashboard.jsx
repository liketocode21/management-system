import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import API from "../services/api";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);

  // Fetch all users
  const fetchUsers = async () => {
  try {
    const res = await API.get("/users?page=1&limit=10");

    setUsers(res.data.users);        // ✅ ONLY array
    setTotalPages(res.data.totalPages);
    setCurrentPage(res.data.currentPage);
  } catch (err) {
    alert("Failed to load users");
  }
};

  useEffect(() => {
    fetchUsers();
  }, []);

  // Activate / Deactivate user
  const toggleUserStatus = async (id, isActive) => {
    const confirm = window.confirm(
      `Are you sure you want to ${isActive ? "deactivate" : "activate"} this user?`
    );

    if (!confirm) return;

    try {
      await API.patch(`/users/${id}/status`, {
        isActive: !isActive
      });
      fetchUsers(); // refresh list
    } catch (error) {
      alert("Action failed");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Admin Dashboard</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Email</th>
            <th>Full Name</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.email}</td>
              <td>{user.fullName}</td>
              <td>{user.role}</td>
              <td>{user.isActive ? "Active" : "Inactive"}</td>
              <td>
                <button
                  onClick={() =>
                    toggleUserStatus(user._id, user.isActive)
                  }
                >
                  {user.isActive ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
