import { useState } from "react";
import useComments from "../../../hooks/useComments";
import CommentItem from "./CommentItem";
import { useFields } from "../../../hooks/useFields";
import { validateRequiredFields } from "../../../utils/collectionUtils";
import "./Comments.css";

function Comments({ postId }) {
    const { values, handleChange, reset } = useFields({ body: "" });
    const [validationError, setValidationError] = useState("");

    const {
        comments,
        loading,
        error,
        operationError,
        clearOperationError,
        saving,
        retry,
        addComment,
        updateComment,
        deleteComment
    } = useComments(postId);

    async function handleAdd(event) {
        event.preventDefault();
        clearOperationError();

        const errorMessage = validateRequiredFields(values, "Please enter a comment." );
        setValidationError(errorMessage);
        if (errorMessage) return;
        try {
            await addComment(values.body.trim());
            reset();
        } catch { }
    }

    const disabled = loading || saving || !!error;

    const noCommentsFound = !loading && !error && comments.length === 0;

    const commentItems = comments.map(comment => (
        <CommentItem
            key={comment.id}
            comment={comment}
            onUpdate={updateComment}
            onDelete={deleteComment}
            clearOperationError={clearOperationError}
            disabled={disabled}
        />
    ));

    return (
        <div className="comments-section">
            <h3>Comments</h3>

            {loading && <p>Loading comments...</p>}

            {error && (
                <>
                    <p className="error">{error}</p>

                    <button onClick={retry} disabled={loading || saving}>
                        Retry
                    </button>
                </>
            )}

            {noCommentsFound && <p>No comments yet.</p>}

            <div className="comments-list">
                {commentItems}
            </div>

            {operationError && (
                <p className="error">{operationError}</p>
            )}

            <form
                className="add-comment"
                onSubmit={handleAdd}
            >
                <textarea
                    name="body"
                    placeholder="Write a comment..."
                    value={values.body}
                    onChange={handleChange}
                />

                <button type="submit" disabled={disabled}>
                    Add Comment
                </button>

                {validationError && (
                    <p className="error">{validationError}</p>
                )}
            </form>
        </div>
    );
}

export default Comments;