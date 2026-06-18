import { useLocation, useNavigate } from "react-router-dom";
import styles from "./account.module.css";

function Account() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  
  const nameFromEmail = email.includes("@") ? email.split("@")[0] : "User";
  const name = location.state?.name || nameFromEmail;

  return (
    <div className={styles.accountPage}>
      
   
      <div className={styles.header}>
        <h2>Account Settings</h2>
      </div>

      
      <div className={styles.profileCard}>
        <div className={styles.avatar}>
          {name.charAt(0).toUpperCase()}
        </div>

        <div className={styles.profileInfo}>
          <h3>{name}</h3>
          <p>{email}</p>
          
        </div>
        
      </div>

      
      <div className={styles.profileSection}>
        
        <p>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor.lorem  Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor.lorem
        </p>
      </div>

      

      

    </div>
  );
}

export default Account;