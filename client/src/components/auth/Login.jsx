import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function Login() {

  const { values, handleChange } = useFields({username: "",password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();  

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const trimmedUsername = values.username.trim();
    const errorMessage = validateRequiredFields({ username: trimmedUsername },"Username is required");

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setLoading(true);

    try {
      const user = await login(trimmedUsername, values.password);
      navigate(`/${user.username}`, { replace: true });
    } 
    catch (err) {
      if (err.status === 401) {
        setError("Invalid username or password");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={values.username}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
          required
        />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>

      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;