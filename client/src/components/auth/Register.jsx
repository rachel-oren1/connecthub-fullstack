import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function Register() {
  const { values, handleChange } = useFields({username: "",password: "",confirmPassword: ""});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { checkRegistration, setRegistrationData } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    const trimmedUsername = values.username.trim();
    const errorMessage = validateRequiredFields( { username: trimmedUsername },"Username is required");

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
      setError("Username can contain only English letters, numbers and _");
      return;
    }

    setLoading(true);

    try {
      await checkRegistration(trimmedUsername, values.password, values.confirmPassword);

      setRegistrationData({username: trimmedUsername, password: values.password});

      navigate("/complete-profile");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register">
      <h1>Register</h1>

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

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={values.confirmPassword}
          onChange={handleChange}
          required
        />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Checking..." : "Next"}
        </button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
