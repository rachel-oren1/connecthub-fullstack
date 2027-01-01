import { Routes, Route, Navigate } from "react-router-dom";
import useAuth from "./hooks/useAuth";
import Home from "./components/home/Home";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import CompleteProfile from "./components/auth/CompleteProfile";
import UserLayout from "./layout/UserLayout";
import Todos from "./components/todos/Todos";
import Posts from "./components/posts/Posts";
import Albums from "./components/albums/Albums";
import Photos from "./components/albums/photos/Photos";

function AppRouter() {
    const { user } = useAuth();

    const isLoggedIn = !!user;

    const userHomePath = isLoggedIn ? `/${user.username}`: "/login";

    const homeRedirect = <Navigate to={userHomePath} replace />;

    const loginElement = isLoggedIn ? homeRedirect : <Login />;
    const registerElement = isLoggedIn ? homeRedirect : <Register />;
    const completeProfileElement = isLoggedIn ? homeRedirect : <CompleteProfile />;

    return (
        <Routes>
            <Route path="/" element={homeRedirect} />

            <Route path="/login" element={loginElement} />

            <Route path="/register" element={registerElement} />

            <Route path="/complete-profile" element={completeProfileElement} />

            <Route path="/:username" element={<UserLayout />}>

                <Route index element={<Home />} />

                <Route path="todos" element={<Todos />} />

                <Route path="posts" element={<Posts />} />
                <Route path="posts/all" element={<Posts />} />

                <Route path="posts/:postId" element={<Posts />} />
                <Route path="posts/all/:postId" element={<Posts />} />

                <Route path="posts/:postId/comments"  element={<Posts />} />

                <Route path="posts/all/:postId/comments" element={<Posts />}/>

                <Route path="albums" element={<Albums />} />

                <Route path="albums/:albumId/photos" element={<Photos />} />

                <Route path="*" element={<h2>404 - Page Not Found</h2>}/>

            </Route>

            <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>
    );
}

export default AppRouter;