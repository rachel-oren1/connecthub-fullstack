function AlbumItem({ album, deleteAlbum, openAlbum, disabled }) {
    function handleOpen() {
        openAlbum(album.id);
    }

    async function handleDelete() {
        try {
            await deleteAlbum(album.id);
        } catch {}
    }

    return (
        <div className="album-item">

            <div className="album-details">
                <span>ID: {album.id}</span>
                <h3>{album.title}</h3>
            </div>

            <div className="album-actions">
                <button onClick={handleOpen}>
                    View Photos
                </button>

                <button onClick={handleDelete} disabled={disabled}>
                    Delete
                </button>
            </div>

        </div>
    );
}

export default AlbumItem;