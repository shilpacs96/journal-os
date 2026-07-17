import { Link } from "react-router-dom";
import { useState } from "react";

import styles from "./LoginForm.module.css";

import AuthCard from "./AuthCard";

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
    <AuthCard>
      <div className={styles.header}>
        <div className={styles.tabs}>
          <span className={styles.active}>Sign In</span>

          <Link to="/signup">Sign Up</Link>
        </div>

        <h1>Welcome Back</h1>

        <p>Sign in to continue your journaling journey.</p>
      </div>

      <div className={styles.body}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <PasswordInput
            label="Password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <div className={styles.options}>
            <Checkbox
              label="Remember me"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
            />

            <button type="button" className={styles.forgot}>
              Forgot Password?
            </button>
          </div>

          <Button type="submit">Sign In</Button>
        </form>
      </div>

      <div className={styles.footer}>
        <Divider />

        <SocialLogin />

        <p className={styles.bottomText}>
          Don't have an account?
          <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </AuthCard>
  );
}

export default LoginForm;
