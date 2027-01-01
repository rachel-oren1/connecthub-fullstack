function UserInfo({ user, onClose }) {
    return (
        <div className="info-overlay">
            <div className="user-info">
                <h2>User Information</h2>

                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
            
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default UserInfo;
