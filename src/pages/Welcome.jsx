import Button from "../components/Button";
import { Link } from "react-router-dom";
import styles from "./Welcome.module.css";
function Welcome() {

    return (
        <div className={styles.welcomePage}>
           <div className={styles.welcomeContent}>
             <h1>Welcome to PopX</h1>
            <p>
                lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <Link to="/signup" className={styles.link}>
                <Button text="Create Account" bgColor="primary" className={styles.createBtn} />
            </Link>
            <Link to="/login" className={styles.link}>
                <Button text="Already Registered? Login" bgColor="secondary" className={styles.loginBtn} />
            </Link>
           </div>
        </div>
    )
}
export default Welcome;