import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import usePhotos from "../../../hooks/usePhotos";
import { buildResourcePath } from "../../../utils/routeUtils";
import PhotoItem from "./PhotoItem";
import { useFields } from "../../../hooks/useFields";
import { validateRequiredFields } from "../../../utils/collectionUtils";
import "./Photos.css";

function Photos() {
    const { albumId } = useParams();
    return <PhotosContent key={albumId} albumId={albumId} />;
}

function PhotosContent({ albumId }) {
    const navigate = useNavigate();
    const { username } = useParams();

    const {
        photos,
        loading,
        error,
        operationError,
        clearOperationError,
        saving,
        accessDenied,
        hasMore,
        loadMore,
        retry,
        addPhoto,
        updatePhoto,
        deletePhoto
    } = usePhotos(albumId);

    const { values, handleChange, reset } = useFields({ title: "", url: "" });

    const [validationError, setValidationError] = useState("");
    const [isAddPhotoOpen, setIsAddPhotoOpen] = useState(false);

    function handleBack() {
        navigate(buildResourcePath(username, "albums"));
    }

    function handleToggleAddPhoto() {
        clearOperationError();
        setValidationError("");
        setIsAddPhotoOpen(prev => !prev);
    }

    async function handleAddPhoto(event) {
        event.preventDefault();

        const errorMessage = validateRequiredFields( values, "Please enter a title and image URL.");

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await addPhoto({ title: values.title.trim(), url: values.url.trim(),});

            reset();
            setIsAddPhotoOpen(false);
        } catch { }
    }

    const disabled = loading || saving || !!error || accessDenied;

    const showContent = !accessDenied;
    const showAddButton = showContent && !error;
    const showAddForm = showAddButton && isAddPhotoOpen;

    const showLoadMore =showContent && !error && !loading && hasMore;

    const showEndMessage = showContent && !error && !loading && !hasMore && photos.length > 0;

    const showEmptyMessage = showContent && !error && !loading && photos.length === 0;

    const showRetry = error && !accessDenied;

    const photoItems = photos.map(photo => (
        <PhotoItem
            key={photo.id}
            photo={photo}
            updatePhoto={updatePhoto}
            deletePhoto={deletePhoto}
            disabled={disabled}
            clearOperationError={clearOperationError}
        />
    ));

    return (
        <div className="photos-page">

            <div className="photos-header">

                <h2>Album #{albumId}</h2>

                <button onClick={handleBack}>
                    Back to Albums
                </button>

                {showAddButton && (
                    <button
                        onClick={handleToggleAddPhoto}
                        disabled={disabled}
                    >
                        Add Photo
                    </button>
                )}

            </div>

            {error && <p className="error">{error}</p>}

            {operationError && (
                <p className="error">{operationError}</p>
            )}

            {showRetry && (
                <button onClick={retry} disabled={loading || saving}>
                    Retry
                </button>
            )}

            {showAddForm && (
                <form
                    className="add-photo-form"
                    onSubmit={handleAddPhoto}
                >
                    <input
                        type="text"
                        name="title"
                        placeholder="Photo title"
                        value={values.title}
                        onChange={handleChange}
                    />

                    <input
                        type="url"
                        name="url"
                        placeholder="Image URL"
                        value={values.url}
                        onChange={handleChange}
                    />

                    {validationError && (
                        <p className="error">{validationError}</p>
                    )}

                    <button type="submit" disabled={disabled}>
                        Save Photo
                    </button>

                    <button
                        type="button"
                        onClick={handleToggleAddPhoto}
                    >
                        Cancel
                    </button>

                </form>
            )}

            {showContent && (
                <div className="photos-list">
                    {photoItems}
                </div>
            )}

            {loading && <p>Loading photos...</p>}

            {showEmptyMessage && <p>No photos found.</p>}

            {showLoadMore && (
                <button
                    className="load-more"
                    onClick={loadMore}
                    disabled={saving}
                >
                    Load More
                </button>
            )}

            {showEndMessage && (
                <p className="photos-end-message">
                    No more photos to load.
                </p>
            )}

        </div>
    );
}

export default Photos;