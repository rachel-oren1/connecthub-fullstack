import { useState } from "react";
import { useFields } from "../../../hooks/useFields";
import { validateRequiredFields } from "../../../utils/collectionUtils";
function PhotoItem({ photo, updatePhoto, deletePhoto, disabled, clearOperationError }) {

    const [isEditing, setIsEditing] = useState(false);
    const { values, handleChange, reset } = useFields({title: photo.title, url: photo.url });

    const [validationError, setValidationError] = useState("");

    function handleEdit() {
        reset({
            title: photo.title,
            url: photo.url
        });
        setValidationError("");
        clearOperationError();
        setIsEditing(true);
    }

    function handleCancel() {
        setValidationError("");
        setIsEditing(false);
    }

    async function handleSave(event) {
        event.preventDefault();

        const errorMessage = validateRequiredFields( values,"Please enter a title and image URL.");

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await updatePhoto(photo.id, {
                title: values.title.trim(),
                url: values.url.trim(),
            });
            setIsEditing(false);
        } catch { }
    }

    async function handleDelete() {
        try {
            await deletePhoto(photo.id);
        } catch { }
    }

    return (
        <div className="photo-item">

            <img
                src={photo.url}
                alt={photo.title}
            />

            <span>ID: {photo.id}</span>

            {isEditing ? (
                <form
                    className="edit-photo-form"
                    onSubmit={handleSave}
                >
                    <input
                        type="text"
                        name="title"
                        value={values.title}
                        onChange={handleChange}
                    />

                    <input
                        type="url"
                        name="url"
                        value={values.url}
                        onChange={handleChange}
                    />
                    {validationError && (
                        <p className="error">{validationError}</p>
                    )}

                    <button type="submit" disabled={disabled}>
                        Save
                    </button>

                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>

                </form>
            ) : (
                <>
                    <h3>{photo.title}</h3>

                    <div className="photo-actions">

                        <button
                            onClick={handleEdit}
                            disabled={disabled}
                        >
                            Edit
                        </button>

                        <button
                            onClick={handleDelete}
                            disabled={disabled}
                        >
                            Delete
                        </button>

                    </div>
                </>
            )}

        </div>
    );
}

export default PhotoItem;