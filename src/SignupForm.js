import React, { useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

const SuccessIndicator = () => (
  <span style={{ color: "green", marginLeft: 8 }}>&#10003;</span>
);

const SignupForm = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  const validate = (field = null, value = null) => {
    let newErrors = { ...errors };
    let fields = { ...inputs, ...(field ? { [field]: value } : {}) };

    if (!fields.username) {
      newErrors.username = "Username cannot be empty.";
    } else {
      delete newErrors.username;
    }

    if (!fields.email) {
      newErrors.email = "Email cannot be empty.";
    } else if (!emailPattern.test(fields.email)) {
      newErrors.email = "Email format is invalid.";
    } else {
      delete newErrors.email;
    }

    if (!fields.password) {
      newErrors.password = "Password cannot be empty.";
    } else if (!passwordPattern.test(fields.password)) {
      newErrors.password =
        "Password must be min 8 chars, include upper & lower case, a number and a special symbol.";
    } else {
      delete newErrors.password;
    }

    if (!fields.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (fields.password !== fields.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    } else {
      delete newErrors.confirmPassword;
    }
    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      validate(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validate();
  };

  const isValid = (name) => touched[name] && !errors[name] && inputs[name].length > 0;

  const formIsValid = Object.keys(errors).length === 0 &&
    Object.values(inputs).every((v) => v);

 
  const handleSubmit = (e) => {
    e.preventDefault();
    validate();
    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPassword: true
    });
    if (formIsValid) {
      alert("Signup successful!");
    }
  };

  return (
    <form className="signup-form" onSubmit={handleSubmit} noValidate>
      <h2>Signup</h2>
      {/* Username */}
      <div className="form-group">
        <label>Username</label>
        <div className="input-wrapper">
          <input
            type="text"
            name="username"
            value={inputs.username}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.username ? "error" : isValid("username") ? "success" : ""}
            autoComplete="off"
          />
          {isValid("username") && <SuccessIndicator />}
        </div>
        {errors.username && touched.username && (
          <span className="error-msg">{errors.username}</span>
        )}
      </div>
      {/* Email */}
      <div className="form-group">
        <label>Email</label>
        <div className="input-wrapper">
          <input
            type="email"
            name="email"
            value={inputs.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.email ? "error" : isValid("email") ? "success" : ""}
            autoComplete="off"
          />
          {isValid("email") && <SuccessIndicator />}
        </div>
        {errors.email && touched.email && (
          <span className="error-msg">{errors.email}</span>
        )}
      </div>
      {/* Password */}
      <div className="form-group">
        <label>Password</label>
        <div className="input-wrapper">
          <input
            type="password"
            name="password"
            value={inputs.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.password ? "error" : isValid("password") ? "success" : ""}
            autoComplete="new-password"
          />
          {isValid("password") && <SuccessIndicator />}
        </div>
        {errors.password && touched.password && (
          <span className="error-msg">{errors.password}</span>
        )}
      </div>
      {/* Confirm Password */}
      <div className="form-group">
        <label>Confirm Password</label>
        <div className="input-wrapper">
          <input
            type="password"
            name="confirmPassword"
            value={inputs.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.confirmPassword ? "error" : isValid("confirmPassword") ? "success" : ""}
            autoComplete="new-password"
          />
          {isValid("confirmPassword") && <SuccessIndicator />}
        </div>
        {errors.confirmPassword && touched.confirmPassword && (
          <span className="error-msg">{errors.confirmPassword}</span>
        )}
      </div>
      <button type="submit" disabled={!formIsValid} className="submit-btn">
        Sign Up
      </button>
    </form>
  );
};

export default SignupForm;
