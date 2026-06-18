import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./login.module.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isDisabled = !email || !password;

  const handleLogin = () => {
    if (isDisabled) return;

    navigate("/account", {
      state: {
        
        email: email
      }
    });
  };

  return (
    <div className={styles.loginPage}>
      <h2 className={styles.title}>Signin to your</h2>
      <h2 className={styles.title}>PopX account</h2>

      <div className={styles.formGroup}>
        <label>Email Address</label>
        <input
          type="text"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        className={styles.btn}
        onClick={handleLogin}
        disabled={isDisabled}
      >
        Login
      </button>
    </div>
  );
}

export default Login;