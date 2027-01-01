import useAuth from "../../hooks/useAuth";

function Home() {
    const { user } = useAuth();
    return (
        <>
            <h2>Welcome--</h2>
            <h2>{user.name}!</h2>
            <p>Select a section to get started.</p>
        </>
    );
}

export default Home;