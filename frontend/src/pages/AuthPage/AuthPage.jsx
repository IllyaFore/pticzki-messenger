import React, { useState } from "react";
import BirdAvatar from "../../components/BirdAvatar/BirdAvatar";
import AuthForm from "../../components/AuthForm/AuthForm";
import "./AuthPage.scss";

const AuthPage = () => {
  const [mode, setMode] = useState("login"); // "login" | "register"

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
  };

  return (
    <div className="auth-page">
      <div className="auth-page__sky" />

      <header className="auth-page__header">
        <div className="auth-page__logo">
          <span className="auth-page__logo-main">Birdy Auth</span>
          <span className="auth-page__logo-sub">Launch your flock</span>
        </div>
      </header>

      <main className="auth-page__content">
        <BirdAvatar mode={mode} />
        <AuthForm mode={mode} onModeChange={handleModeChange} />
      </main>

      <div className="auth-page__ground">
        <div className="auth-page__hill" />
        <div className="auth-page__hill auth-page__hill--right" />
      </div>
    </div>
  );
};

export default AuthPage;
