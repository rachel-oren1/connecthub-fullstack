
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function CompleteProfile() {
    const { values, handleChange } = useFields({name: "",email: ""});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { user, registrationData, completeRegistration } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        const errorMessage = validateRequiredFields({ name: values.name },"Full name is required");

        if (errorMessage) {
            setError(errorMessage);
            return;
        }

        setLoading(true);

        try {
            const profileData = {
                name: values.name.trim(),
                email: values.email.trim()
            };

            const createdUser = await completeRegistration(profileData);
            navigate(`/${encodeURIComponent(createdUser.username)}`, {
                replace: true
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    if (!registrationData && !loading && !user) {
        return <Navigate to="/register" replace />;
    }

    return (
        <div className="complete-profile">
            <h1>Complete Profile</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={values.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={values.email}
                    onChange={handleChange}
                    required
                />

                {error && <p>{error}</p>}

                <button type="submit" disabled={loading} >
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>
        </div>
    );
}

export default CompleteProfile;
