import React, { useState } from "react";
import "./AuthForm.scss";

const API_BASE = "http://localhost:5000"; // поменяй под свой бэкенд

const AuthForm = ({ mode, onModeChange }) => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTabClick = (nextMode) => {
    if (nextMode === mode) return;
    onModeChange(nextMode);
    setError("");
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (mode === "register" && form.password !== form.confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";

      const payload =
        mode === "login"
          ? {
              username: form.username,
              password: form.password,
            }
          : {
              username: form.username,
              email: form.email,
              password: form.password,
            };

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Что-то пошло не так");
      }

      setMessage(
        data.message ||
          (mode === "login" ? "Полетели! Успешный вход 🐦" : "Добро пожаловать в стаю 🐣")
      );

      // тут можно сохранить токен/юзера
      // localStorage.setItem("token", data.token);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchMode = () => {
    const nextMode = mode === "login" ? "register" : "login";
    handleTabClick(nextMode);
  };

  return (
    <section className="auth-card">
      <div className="auth-card__tabs">
        <button
          type="button"
          className={`auth-card__tab ${
            mode === "login" ? "auth-card__tab--active" : ""
          }`}
          onClick={() => handleTabClick("login")}
        >
          Вход
        </button>
        <button
          type="button"
          className={`auth-card__tab ${
            mode === "register" ? "auth-card__tab--active" : ""
          }`}
          onClick={() => handleTabClick("register")}
        >
          Регистрация
        </button>
      </div>

      <h1 className="auth-card__title">
        {mode === "login" ? "Влетай в игру" : "Собери свою стаю"}
      </h1>
      <p className="auth-card__subtitle">
        {mode === "login"
          ? "Введи ник и пароль — и катапульта уже натянута."
          : "Придумай ник, оставь почту и готовься к старту."}
      </p>

      <form className="auth-card__form" onSubmit={handleSubmit}>
        <div className="auth-card__field">
          <label htmlFor="username">Никнейм</label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="red_bird"
            value={form.username}
            onChange={handleChange}
            required
          />
        </div>

        {mode === "register" && (
          <div className="auth-card__field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="bird@nest.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="auth-card__field">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        {mode === "register" && (
          <div className="auth-card__field">
            <label htmlFor="confirmPassword">Повтор пароля</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {error && (
          <div className="auth-card__alert auth-card__alert--error">
            {error}
          </div>
        )}

        {message && (
          <div className="auth-card__alert auth-card__alert--success">
            {message}
          </div>
        )}

        <button className="auth-card__submit" type="submit" disabled={loading}>
          <span className="auth-card__button-inner">
            <span className="auth-card__sling" />
            <span>
              {loading
                ? "Заряжаем пращу..."
                : mode === "login"
                ? "Запустить птицу"
                : "Вывести птенца"}
            </span>
          </span>
        </button>
      </form>

      <button
        type="button"
        className="auth-card__mode-switch"
        onClick={handleSwitchMode}
      >
        {mode === "login"
          ? "Нет аккаунта? Стать новым птенцом"
          : "Уже в стае? Войти"}
      </button>
    </section>
  );
};

export default AuthForm;
