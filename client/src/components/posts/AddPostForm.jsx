import { useState } from "react";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function AddPostForm({ addPost, onClose, operationError, disabled }) {
    const { values, handleChange } = useFields({ title: "", body: "" });

    const [validationError, setValidationError] = useState("");

    async function handleAdd(event) {
        event.preventDefault();

        const errorMessage = validateRequiredFields(
            values,
            "Please enter a title and post content."
        );

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await addPost(
                values.title.trim(),
                values.body.trim()
            );
            onClose();
        } catch { }
    }

    return (
        <div className="post-modal-overlay">
            <div
                className="post-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-post-title"
            >
                <div className="post-modal-header">
                    <h2 id="create-post-title">
                        Create a post
                    </h2>
                    <button
                        className="close-post-modal"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                <form
                    className="post-modal-form"
                    onSubmit={handleAdd}
                >
                    <label>Post title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Give your post a title..."
                        value={values.title}
                        onChange={handleChange}
                        autoFocus
                    />
                    <label>Post content</label>
                    <textarea
                        name="body"
                        placeholder="What's on your mind?"
                        value={values.body}
                        onChange={handleChange}
                    />
                    {validationError && (
                        <p className="error">{validationError}</p>
                    )}
                    {operationError && (
                        <p className="error">{operationError}</p>
                    )}

                    <div className="post-modal-actions">
                        <button
                            type="button"
                            className="cancel-post"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="publish-post"
                            disabled={disabled}
                        >
                            Publish Post
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}


export default AddPostForm;