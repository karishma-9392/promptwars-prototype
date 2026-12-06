import Auth from "./auth";
import { useState } from "react";

function Auth({ onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      isLogin
        ? "Login demo successful!"
        : "Registration demo successful!"
    );
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <button style={styles.back} onClick={onBack}>
          ← Back to Home
        </button>

        <h1 style={styles.logo}>🌐 WORLDLINK AI</h1>
        <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

        <p style={styles.subtitle}>
          {isLogin
            ? "Connect with talented people worldwide."
            : "Join our global collaboration community."}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                style={styles.input}
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </>
          )}

          <input
            style={styles.input}
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button style={styles.submit} type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p style={styles.switch}>
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            style={styles.link}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? " Register" : " Login"}
          </span>
        </p>

        <p style={styles.footer}>
          Connect. Collaborate. Create.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#101c38,#174c82)",
    padding: "20px"
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "420px",
    textAlign: "center",
    boxShadow: "0 10px 35px #0003"
  },
  logo: { color: "#1769aa" },
  subtitle: { color: "#666", marginBottom: "25px" },
  input: {
    width: "100%",
    padding: "13px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    fontSize: "15px",
    color: "#111"
  },
  back: {
    display: "block",
    margin: "0 0 20px",
    background: "#e8f1fa",
    color: "#1769aa"
  },
  submit: {
    width: "100%",
    padding: "14px",
    background: "#1769aa",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontSize: "16px"
  },
  switch: { marginTop: "22px", color: "#555" },
  link: {
    color: "#1769aa",
    cursor: "pointer",
    fontWeight: "bold"
  },
  footer: { color: "#888", fontSize: "13px", marginTop: "25px" }
};

export default Auth;
