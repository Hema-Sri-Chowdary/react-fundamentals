
import { useState } from "react";

function PasswordToggle() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function togglePassword() {
    setShowPassword(!showPassword);
  }

  return (
    <div className="password-box">
      <h2>Password Visibility</h2>

      <label>Password</label>

      <div className="password-input">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button onClick={togglePassword}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      {password === "" && (
        <p className="error">Password cannot be empty</p>
      )}

      <p>
        Password is currently: {showPassword ? "Visible" : "Hidden"}
      </p>
    </div>
  );
}

export default PasswordToggle;
