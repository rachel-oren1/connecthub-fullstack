import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import Comments from "./comments/Comments";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";
function PostItem({
    post,
    isSelected,
    showComments,
    onSelect,
    onUpdate,
    onDelete,
    onToggleComments,
    operationError,
    clearOperationError,
    disabled
}) {
    const { user } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const { values, handleChange, reset } = useFields({ title: post.title, body: post.body });
    const [validationError, setValidationError] = useState("");

    const isOwner = user != null && String(user.id) === String(post.userId);

    function handleSelect() {
        onSelect(post.id);
    }

    function handleStartEdit() {
        reset({title: post.title,body: post.body});
        setValidationError("");
        clearOperationError();
        setIsEditing(true);
    }

    async function handleSaveEdit() {
        if (!isOwner) return;
        const errorMessage = validateRequiredFields(values,"Please enter a title and body.");
        setValidationError(errorMessage);
        if (errorMessage) return;
        try {
            await onUpdate(post.id, {
                title: values.title.trim(),
                body: values.body.trim()
            });
            setIsEditing(false);
        } catch { }
    }

    async function handleDelete() {
        if (!isOwner) return;
        setValidationError("");
        try {
            await onDelete(post.id);
        } catch { }
    }

    function handleCancelEdit() {
        setIsEditing(false);
        setValidationError("");
    }

    function handleToggleComments() {
        onToggleComments(post.id);
    }

    function handleContentClick(event) {
        event.stopPropagation();
    }

    const authorName = post.name || "Unknown user";
    const authorInitial = authorName.charAt(0).toUpperCase();
    return (
        <div className="post-item">

            <div
                className="post-header"
                onClick={handleSelect}
            >
                <div className="post-avatar">
                    {authorInitial}
                </div>

                <div className="post-summary">

                    <div className="post-meta">
                        <span className="post-author">
                            {authorName}
                        </span>

                        <span className="post-id">
                            #{post.id}
                        </span>
                    </div>

                    <span className="post-title">
                        {post.title}

                    </span>

                    <p className="post-preview">
                        {post.body}
                    </p>

                    <span className="post-read-more">
                        Read more
                    </span>

                </div>
            </div>

            {isSelected && (
                <div
                    className="post-reader-overlay"
                    onClick={handleSelect}
                >
                    <div
                        className="post-reader-modal"
                        onClick={handleContentClick}
                    >

                        <h2>{post.title}</h2>
                        <button
                            className="close-post"
                            onClick={handleSelect}
                            aria-label="Close post"
                            title="Close post"
                        >
                            ×
                        </button>
                        <div className="post-reader-author">
                            <div className="post-avatar">
                                {authorInitial}
                            </div>

                            <span>By {authorName}</span>

                            {isOwner && !isEditing && (
                                <div className="post-reader-actions">
                                    <button
                                        className="edit-icon"
                                        onClick={handleStartEdit}
                                        disabled={disabled}
                                        title="Edit post"
                                        aria-label="Edit post"
                                    />

                                    <button
                                        className="delete-icon"
                                        onClick={handleDelete}
                                        disabled={disabled}
                                        title="Delete post"
                                        aria-label="Delete post"
                                    />
                                </div>
                            )}
                        </div>

                        <div className="post-details">

                            {isEditing ? (
                                <>
                                    <input
                                        type="text"
                                        name="title"
                                        value={values.title}
                                        onChange={handleChange}
                                    />

                                    <textarea
                                        name="body"
                                        value={values.body}
                                        onChange={handleChange}
                                    />

                                    <div className="post-actions">
                                        <button onClick={handleSaveEdit} disabled={disabled}>
                                            Save
                                        </button>

                                        <button onClick={handleCancelEdit}>
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="post-body">
                                        {post.body}
                                    </p>

                                    <button
                                        className="comments-button"
                                        onClick={handleToggleComments}
                                    >
                                        {showComments ? "Hide Comments" : "Show Comments"}
                                    </button>

                                    {showComments && (
                                        <Comments postId={post.id} />
                                    )}

                                </>
                            )}

                            {validationError && (<p className="error">{validationError}</p>)}

                            {operationError && (<p className="error">{operationError}</p>)}

                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PostItem;