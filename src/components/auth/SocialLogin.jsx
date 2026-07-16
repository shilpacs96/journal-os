import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebookF } from "react-icons/fa";

import styles from "./SocialLogin.module.css";

function SocialLogin() {
  return (
    <div className={styles.container}>
      <button className={styles.socialBtn}>
        <FcGoogle size={22} />
      </button>

      <button className={styles.socialBtn}>
        <FaGithub size={20} />
      </button>

      <button className={styles.socialBtn}>
        <FaFacebookF size={18} color="#1877F2" />
      </button>
    </div>
  );
}

export default SocialLogin;
