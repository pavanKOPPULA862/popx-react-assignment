import { useNavigate } from "react-router-dom";
import styles from "./signup.module.css";
function Signup() {
    const navigate=useNavigate();
    return (
        <div className={styles.signupPage}>
            <div>
                <h1 className={styles.title}>
                    Create your
                </h1>
                <h1 className={styles.title}>
                    popX account
                </h1>
                <div className={styles.formGroup}>
                    <label>Full Name*</label>
                    <input type="text" placeholder="Enter your full name"/>
                </div>
                <div className={styles.formGroup}>
                    <label>Phone Number*</label>
                    <input type="text" placeholder="Enter your phone number"/>

                </div>
                <div className={styles.formGroup}>
                    <lable>Email*</lable>
                    <input type="email" placeholder="Enter your email"/>

                </div>
                <div className={styles.formGroup}>
                    <label>Password*</label>
                    <input type="password" placeholder="Enter password" />
                </div>
                <div className={styles.formGroup}>
                    <label>Company name</label>
                    <input type="text" placeholder="Enter company name" />
                </div>
                <div className={styles.radioSection}>
                    <p>are you an agency?*</p>
                    <div>
                        <label >
                            <input type="radio" name="agency" defaultChecked />
                            Yes
                        </label>
                        <label>
                            <input type="radio" name="agency"  />
                            No
                        </label>
                    </div>
                </div>
                <button className={styles.btn} onClick={()=>navigate("/account")}>Create Account</button>

            </div>
        </div>
    )
}
export default Signup;