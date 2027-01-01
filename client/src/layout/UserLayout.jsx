import { useState } from "react";
import useAuth from "../hooks/useAuth";
import UserInfo from "./UserInfo";
import { buildResourcePath } from "../utils/routeUtils";
import "./UserLayout.css";
import {
    useNavigate,
    Outlet,
    useParams,
    Navigate,
    NavLink
} from "react-router-dom";

function UserLayout() {
    const { user, logout } = useAuth();
    const { username } = useParams();
    const navigate = useNavigate();

    const [showInfo, setShowInfo] = useState(false);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.username !== username) {
        return <Navigate to={`/${user.username}`} replace />;
    }
    
    function handleLogout() {
        logout();
        navigate("/login", { replace: true });
    }

    function handleOpenInfo() {
        setShowInfo(true);
    }

    function handleCloseInfo() {
        setShowInfo(false);
    }

    return (
        <div className="user-layout">

            <aside className="sidebar">
                <div className="profile">
                    <div className="profile-btn">
                        <span className="avatar">{user.name[0]}</span>
                        <span className="profile-text">
                            <span className="profile-name">{user.name}</span>
                            <span className="profile-email">{user.email}</span>
                        </span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <NavLink
                        className="nav-item"
                        to={buildResourcePath(username, "todos")}
                    >
                        <span className="nav-icon"><img className="nav-icon" src="/todos.png" alt="" /></span>
                        Todos
                    </NavLink>

                    <NavLink
                        className="nav-item"
                        to={buildResourcePath(username, "albums")}
                    >
                        <span className="nav-icon"><img className="nav-icon" src="/albums.png" alt="" /></span>
                        Albums
                    </NavLink>

                    <NavLink
                        className="nav-item"
                        to={buildResourcePath(username, "posts")}
                    >
                        <span className="nav-icon"><img className="nav-icon" src="/posts.png" alt="" /></span>
                        Posts
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <button
                        type="button"
                        className="info-button"
                        onClick={handleOpenInfo}
                    >
                        <span className="info-icon"><img className="nav-icon" src="/info.png" alt="" /></span>
                        Info
                    </button>
                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                        aria-label="Logout"
                        title="Logout"
                    >
                        <img src="/logout.png" alt="" />
                    </button>
                </div>
            </aside>

            <main className="content">
                <Outlet />
            </main>

            {showInfo && (
                <UserInfo
                    user={user}
                    onClose={handleCloseInfo}
                />
            )}
        </div>
    );
}

export default UserLayout;
