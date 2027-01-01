import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useAlbums from "../../hooks/useAlbums";
import { buildResourcePath } from "../../utils/routeUtils";
import AlbumItem from "./AlbumItem";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";
import "./Albums.css";

function Albums() {

    const navigate = useNavigate();
    const { username } = useParams();

    const {
        loading,
        error,
        operationError,
        clearOperationError,
        saving,
        retry,
        addAlbum,
        deleteAlbum,
        searchBy,
        searchValue,
        filteredItems: filteredAlbums,
        handleSearchByChange,
        handleSearchValueChange
    } = useAlbums();

    const { values, handleChange, reset } = useFields({
        title: ""
    });

    const [validationError, setValidationError] = useState("");
    async function handleAdd(event) {
        event.preventDefault();
        clearOperationError();

        const errorMessage = validateRequiredFields(
            values,
            "Please enter an album title."
        );

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await addAlbum(values.title.trim());
            reset();
        } catch { }
    }

    function handleOpenAlbum(albumId) {
        const path = buildResourcePath(username, "albums", albumId, "photos");
        navigate(path);
    }

    const disabled = loading || saving || !!error;
    const noAlbumsFound = !loading && !error && filteredAlbums.length === 0;

    const albumItems = filteredAlbums.map(album => (
        <AlbumItem
            key={album.id}
            album={album}
            deleteAlbum={deleteAlbum}
            openAlbum={handleOpenAlbum}
            disabled={disabled} />
    ));

    return (
        <div className="albums-page">
            <h2>My Albums</h2>
            <div className="albums-controls">
                <label>
                    Search by:
                    <select
                        value={searchBy}
                        onChange={handleSearchByChange}
                    >
                        <option value="id">ID</option>
                        <option value="title">Title</option>
                    </select>
                </label>

                <input
                    type="text"
                    placeholder="Search albums..."
                    value={searchValue}
                    onChange={handleSearchValueChange}
                />
            </div>

            {loading && <p>Loading albums...</p>}

            {error && (
                <>
                    <p className="error">{error}</p>

                    <button onClick={retry} disabled={loading || saving}>
                        Retry
                    </button>
                </>
            )}

            {noAlbumsFound && <p>No albums found.</p>}

            <div className="albums-list">
                {albumItems}
            </div>

            {operationError && <p className="error">{operationError}</p>}

            <form className="add-album" onSubmit={handleAdd}>
                <input
                    type="text"
                    name="title"
                    placeholder="New album title"
                    value={values.title}
                    onChange={handleChange}
                />
                {validationError && (
                    <p className="error">{validationError}</p>
                )}

                <button type="submit" disabled={disabled}>
                    + Add Album
                </button>
            </form>

        </div>
    );
}

export default Albums;