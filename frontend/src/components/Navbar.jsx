import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data.user || res.data);
      } catch (err) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div>
      <hr />

      <p>
        Logged in as: <b>{user.fullName}</b>{" "}
        | Role: <b>{user.role}</b>
      </p>
<button onClick={() => navigate("/profile")}>
  View Profile
</button>
      <button onClick={logout}>Logout</button>

      <hr />
    </div>
  );
}

export default Navbar;
