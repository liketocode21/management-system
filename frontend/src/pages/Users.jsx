import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  const fetchUsers = async (page) => {
    try {
      const res = await API.get(`/users?page=${page}&limit=10`);

      // backend now returns { users, totalPages, currentPage }
      setUsers(res.data.users);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (err) {
      alert("Access denied or session expired");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchUsers(currentPage);
  }, [currentPage]);

  const toggleStatus = async (id, currentStatus) => {
    try {
      await API.patch(`/users/${id}/status`, {
        isActive: !currentStatus
      });

      alert("Status updated");

      // refresh current page WITHOUT reload
      fetchUsers(currentPage);
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div>
      <h2>Users List</h2>

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>

      <br /><br />

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <>
          <table border="1" cellPadding="5">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.isActive ? "Active" : "Inactive"}</td>
                  <td>
                    <button
                      onClick={() =>
                        toggleStatus(user._id, user.isActive)
                      }
                    >
                      {user.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <br />

          {/* Pagination Controls */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            {" "}Page {currentPage} of {totalPages}{" "}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </>
      )}
    </div>
  );
}

export default Users;
