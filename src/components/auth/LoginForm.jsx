import { Link } from "react-router-dom";
import { useState } from "react";

import styles from "./LoginForm.module.css";

import Input from "../common/Input/Input";
import PasswordInput from "../common/PasswordInput/PasswordInput";
import Button from "../common/Button/Button";
import Checkbox from "../common/Checkbox/Checkbox";
import Divider from "../common/Divider/Divider";
import SocialLogin from "./SocialLogin";

function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);
  }

  return (
    <div className={styles.card}>
      <div className={styles.tabs}>
        <span className={styles.active}>Sign In</span>

        <Link to="/signup">Sign Up</Link>
      </div>

      <h1>Welcome back</h1>

      <p className={styles.subtitle}>
        Sign in to continue your journaling experience.
      </p>

      <form onSubmit={handleSubmit}>
        <Input
          label="Email"
          type="email"
          placeholder="Email address"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <PasswordInput
          label="Password"
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <div className={styles.options}>
          <Checkbox
            label="Remember me"
            checked={formData.remember}
            name="remember"
            onChange={handleChange}
          />

          <button type="button" className={styles.forgot}>
            Forgot Password?
          </button>
        </div>

        <Button type="submit">Sign In</Button>
      </form>

      <Divider />

      <SocialLogin />

      <p className={styles.footer}>
        Don't have an account?
        <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default LoginForm;
