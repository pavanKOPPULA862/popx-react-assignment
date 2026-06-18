import styles from "./Account.module.css";

const AVATAR_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Ccircle cx='36' cy='36' r='36' fill='%23cebafb'/%3E%3Ccircle cx='36' cy='28' r='14' fill='%236c25ff'/%3E%3Cellipse cx='36' cy='62' rx='22' ry='16' fill='%236c25ff'/%3E%3C/svg%3E`;

function Account() {
    return (
        <div className={styles.accountPage}>
            <div className={styles.header}>
                <h1 className={styles.heading}>Account Settings</h1>
            </div>

            <div className={styles.profileCard}>
                <div className={styles.avatarWrapper}>
                    <img
                        src={AVATAR_SVG}
                        alt="Profile avatar"
                        className={styles.avatar}
                    />
                    <button className={styles.changePhotoBtn}>Change Photo</button>
                </div>
                <div className={styles.profileInfo}>
                    <p className={styles.name}>Marry Doe</p>
                    <p className={styles.email}>marry@gmail.com</p>
                    <p className={styles.bio}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Amet minim mollit non deserunt ullamco.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Account;
