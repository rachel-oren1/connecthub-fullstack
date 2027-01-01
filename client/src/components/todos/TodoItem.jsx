import { useState } from "react";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function TodoItem({ todo, updateTodo, deleteTodo, disabled }) {
    const [isEditing, setIsEditing] = useState(false);
    const { values, handleChange, reset } = useFields({title: todo.title});

    const [validationError, setValidationError] = useState("");

    function handleStartEdit() {
        reset({ title: todo.title });
        setValidationError("");
        setIsEditing(true);
    }

    async function handleSaveEdit() {
        const errorMessage = validateRequiredFields(values, "Please enter a todo title.");

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await updateTodo(todo.id, {
                title: values.title.trim()
            });

            setIsEditing(false);
        } catch { }
    }

    async function handleToggleCompleted() {

        try {
            await updateTodo(todo.id, {
                completed: !todo.completed
            });
        } catch { }
    }

    async function handleDelete() {
        try {
            await deleteTodo(todo.id);
        } catch { }
    }

    function handleCancelEdit() {
        setValidationError("");
        setIsEditing(false);
    }

    const itemClassName = todo.completed ? "todo-item completed" : "todo-item";

    return (
        <div className={itemClassName}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={handleToggleCompleted}
                disabled={disabled}
            />

            {isEditing ? (
                <>
                    <input
                        type="text"
                        name="title"
                        className="todo-edit-input"
                        value={values.title}
                        onChange={handleChange}
                    />
                    {validationError && (
                        <p className="error">{validationError}</p>
                    )}

                    <div className="todo-actions editing">
                        <button onClick={handleSaveEdit} disabled={disabled}>
                            Save
                        </button>

                        <button onClick={handleCancelEdit} disabled={disabled}>
                            Cancel
                        </button>
                    </div>
                </>
            ) : (
                <>
                    <span className="todo-title">{todo.title}</span>
                    <span className="todo-id">#{todo.id}</span>

                    <div className="todo-actions">
                        <button onClick={handleStartEdit}>
                            Edit
                        </button>

                        <button className="delete" onClick={handleDelete} disabled={disabled}>                            Delete
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default TodoItem;
