import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setUser(res.data);
        setFullName(res.data.fullName);
        setEmail(res.data.email);
      } catch {
        alert("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  const updateProfile = async () => {
    try {
      await API.put("/users/profile", { fullName, email });
      alert("Profile updated successfully");
    } catch (err) {
      alert("Profile update failed");
    }
  };

  const changePassword = async () => {
  if (!oldPassword || !newPassword) {
    alert("Both password fields are required");
    return;
  }

  try {
    await API.put("/users/change-password", {
      oldPassword,
      newPassword
    });

    alert("Password updated successfully");
    setOldPassword("");
    setNewPassword("");
  } catch (err) {
    alert(err.response?.data?.message || "Password update failed");
  }
};

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>User Profile</h2>

      <p><b>Current Name:</b> {user.fullName}</p>
      <p><b>Current Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>

      <hr />

      <h3>Edit Profile</h3>
      <input
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Full Name"
      />
      <br /><br />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <br /><br />

      <button onClick={updateProfile}>Save</button>

      <hr />

      <h3>Change Password</h3>
      <input
        type="password"
        placeholder="Old Password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={changePassword}>Change Password</button>

      <hr />

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default Profile;
