import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import styles from "./Login.module.css";

function Login() {
    const navigate = useNavigate();

    return (
        <div className={styles.loginPage}>
            <div className={styles.loginContent}>
                <h1 className={styles.title}>Sign in to your PopX account</h1>
                <p className={styles.subtitle}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
                <div className={styles.formGroup}>
                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" />
                </div>
                <div className={styles.formGroup}>
                    <label>Password</label>
                    <input type="password" placeholder="Enter password" />
                </div>
                <button className={styles.btn} onClick={() => navigate("/account")}>
                    Login
                </button>
                <p className={styles.signupPrompt}>
                    Don't have an account?{" "}
                    <Link to="/signup" className={styles.signupLink}>Create one</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
