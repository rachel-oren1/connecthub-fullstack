import { useState } from "react";
import useAuth from "../../../hooks/useAuth";
import { useFields } from "../../../hooks/useFields";
import { validateRequiredFields } from "../../../utils/collectionUtils";

function CommentItem({ comment, onUpdate, onDelete, clearOperationError, disabled }) {
    const { user } = useAuth();
    const { values, handleChange, reset } = useFields({ body: comment.body });

    const [isEditing, setIsEditing] = useState(false);
    const [validationError, setValidationError] = useState("");

    const isOwner = user != null && (
        comment.userId != null ? String(user.id) === String(comment.userId)
         : Boolean(user.email) && user.email === comment.email
    )

    function handleStartEdit() {
        reset({ body: comment.body });
        setValidationError("");
        clearOperationError();
        setIsEditing(true);
    }

    function handleCancelEdit() {
        setIsEditing(false);
        setValidationError("");
    }

    async function handleSaveEdit() {
        if (!isOwner) return;

        const errorMessage = validateRequiredFields( values,"Please enter a comment.");

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await onUpdate(comment.id, {
                body: values.body.trim()
            });

            setIsEditing(false);
        } catch { }
    }

    async function handleDelete() {
        if (!isOwner) return;

        setValidationError("");

        try {
            await onDelete(comment.id);
        } catch { }
    }

    return (
        <div className="comment-item">

            <div className="comment-header">
                <strong>{comment.name}</strong>
                <span>{comment.email}</span>
            </div>

            {isEditing && isOwner ? (
                <>
                    <textarea
                        name="body"
                        value={values.body}
                        onChange={handleChange}
                    />

                    <div className="comment-actions">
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
                    <p className="comment-body">
                        {comment.body}
                    </p>

                    {isOwner && (
                        <div className="comment-actions">
                            <button onClick={handleStartEdit} disabled={disabled}>
                                Edit
                            </button>

                            <button onClick={handleDelete} disabled={disabled}>
                                Delete
                            </button>
                        </div>
                    )}
                </>
            )}

            {validationError && (
                <p className="error">{validationError}</p>
            )}

        </div>
    );
}

export default CommentItem;