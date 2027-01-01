import { useState } from "react";
import { postData } from "../services/api";
import {checkRegistration,checkUsernameAvailability} from "../services/authService";
export function useAuthState() {

    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("currentUser");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    const [registrationData, setRegistrationData] = useState(null);

    function saveUser(userData) {
        const safeUser = { ...userData };
        delete safeUser.password;

        setUser(safeUser);
        localStorage.setItem("currentUser", JSON.stringify(safeUser));

        return safeUser;
    }

    async function login(username, password) {
        const loggedInUser = await postData("login", {
            username,
            password
        });

        return saveUser(loggedInUser);
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("currentUser");
    }

    async function completeRegistration(profileData) {
        if (!registrationData) {
            throw new Error("Registration data is missing");
        }

        await checkUsernameAvailability(registrationData.username);

        const newUser = {
            ...profileData,
            ...registrationData
        };

        const createdUser = await postData("users", newUser);
        const safeUser = saveUser(createdUser);
        setRegistrationData(null);
        return safeUser;
    }

    return {
        user,
        login,
        logout,
        checkRegistration,
        registrationData,
        setRegistrationData,
        completeRegistration
    };
}
