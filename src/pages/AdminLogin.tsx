import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SECRET_CODE = "emmes123"; // change if needed

export default function AdminLogin() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (code === SECRET_CODE) {
      localStorage.setItem("adminAuth", "true");
      navigate("/admin-dashboard");
    } else {
      alert("Wrong Secret Code");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Admin Login</h2>
      <input
        type="password"
        placeholder="Enter Secret Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <br /><br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
