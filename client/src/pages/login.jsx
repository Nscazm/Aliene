import { SignupForm, LoginForm } from "../components/login/form";
import { useState } from "react";
import "../css/pages/login.css";

export default function Login() {
  const [showComponent, setShowComponent] = useState(false);

  return (
    <>
      <div className="login-container">
        {!showComponent && (
          <LoginForm toggleComponent={() => setShowComponent(true)} />
        )}

        {showComponent && (
          <SignupForm toggleComponent={() => setShowComponent(false)} />
        )}
      </div>
    </>
  );
}
