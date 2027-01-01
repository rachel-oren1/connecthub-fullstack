import { BrowserRouter } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import { useAuthState } from "./hooks/useAuthState";
import AppRouter from "./AppRouter";

import "./App.css";

function App() {
    const auth = useAuthState();

    return (
        <AuthContext.Provider value={auth}>
            <BrowserRouter>
                <AppRouter />
            </BrowserRouter>
        </AuthContext.Provider>
    );
}

export default App;