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

function SignupForm() {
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
          <Link to="/login">Sign In</Link>

          <span className={styles.active}>Sign Up</span>
        </div>

        <h1>Create Account</h1>

        <p>Sign up to start your journaling journey.</p>
      </div>

      <div className={styles.body}>
        <form onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />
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
              label="I agree to the Terms and Conditions "
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />

            <button type="button" className={styles.forgot}>
              Create Account
            </button>
          </div>

          <Button type="submit">Sign Up</Button>
        </form>
      </div>

      <div className={styles.footer}>
        <Divider />

        <SocialLogin />

        <p className={styles.bottomText}>
          Already have an account?
          <Link to="/login">Sign In</Link>
        </p>
      </div>
    </AuthCard>
  );
}

export default SignupForm;
