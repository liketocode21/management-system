import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isStrongPassword = (password) => {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  return regex.test(password);
};
  const navigate = useNavigate();

  const handleSignup = async (e) => {
  e.preventDefault();

  if (!isStrongPassword(password)) {
    alert(
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
    );
    return;
  }

  try {
    await API.post("/auth/signup", {
      fullName,
      email,
      password
    });

    alert("Signup successful. Please login.");
    navigate("/login");
  } catch (err) {
    alert(err.response?.data?.message || "Signup failed");
  }
};

  return (
    <div>
      <h2>Signup</h2>

      <input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSignup}>Signup</button>

      <br /><br />

      <p>
        Already a user?{" "}
        <button onClick={() => navigate("/login")}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Signup;
