import { getData } from "./api";

const RESERVED_USERNAMES = [
    "login",
    "register",
    "complete-profile"
];

export async function checkUsernameAvailability(username) {
    if (RESERVED_USERNAMES.includes(username.toLowerCase())) {
        throw new Error("This username is reserved.");
    }

    const existingUsers = await getData(
        `users?username=${encodeURIComponent(username)}`
    );

    if (existingUsers.length > 0) {
        throw new Error("Username already exists");
    }
}

export async function checkRegistration(username, password, confirmPassword) {
    if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long.");
    }

    if (!/^[A-Za-z0-9!@#$%^&*()_+\-=]+$/.test(password)) {
        throw new Error("Password must contain only English letters, numbers or allowed special characters.");
    }

    if (!/[A-Z]/.test(password)) {
        throw new Error("Password must contain at least one uppercase letter.");
    }

    if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
    }

    await checkUsernameAvailability(username);
}