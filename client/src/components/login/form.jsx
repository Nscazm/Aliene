import { useState } from "react";
import axios from "axios";
import Logo from "../../assets/reportLogo.png";
import "../../css/componets/login/form.css";

function SignupForm({ toggleComponent }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirm) return alert("Passwords do not match");

    try {
      const response = await axios.post("http://localhost:5000/user/signup", {
        email,
        password,
      });

      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userId", response.data.user_id); // store userId

      window.location.href = "/home";
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <div className="signup">
        <div className="logo">
          <img src={Logo} />
          <h3>Accident Report</h3>
        </div>

        <form className="signup-form" onSubmit={handleSignup}>
          <div className="input-container">
            <div className="icon">&#128100;</div>
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-container">
            <div className="icon">&#128274;</div>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-container">
            <div className="icon">&#128273;</div>
            <input
              type="password"
              placeholder="Confirm password"
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          <button type="submit">Sign Up</button>
        </form>

        <div className="login-link">
          <p>
            Have an account? <a onClick={toggleComponent}>Log in</a>
          </p>
        </div>
      </div>
    </>
  );
}

function LoginForm({ toggleComponent }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/user/login", {
        email,
        password,
      });

      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userId", response.data.user_id); // store userId

      window.location.href = "/home";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <div className="login">
        <div className="logo">
          <img src={Logo} />
          <h3>Accident Report</h3>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-container">
            <div className="icon">&#128100;</div>
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-container">
            <div className="icon">&#128274;</div>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit">Login</button>
        </form>

        <div className="signup-link">
          <p>
            Don't have an account? <a onClick={toggleComponent}>Sign up</a>
          </p>
        </div>
      </div>
    </>
  );
}

export { SignupForm, LoginForm };
