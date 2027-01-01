
import { useState } from "react";
import useTodos from "../../hooks/useTodos";
import TodoItem from "./TodoItem";
import { useFields } from "../../hooks/useFields";
import { validateRequiredFields } from "../../utils/collectionUtils";

function Todos() {
    const {
        loading,
        fetchError,
        operationError,
        saving,
        retry,
        addTodo,
        deleteTodo,
        updateTodo,
        sortBy,
        searchBy,
        searchValue,
        sortedItems: sortedTodos,
        handleSortChange,
        handleSearchByChange,
        handleSearchValueChange
    } = useTodos();

    const { values, handleChange, reset } = useFields({title: ""});

    const [validationError, setValidationError] = useState("");
    
    async function handleAdd(event) {
        event.preventDefault();

        const errorMessage = validateRequiredFields(values,"Please enter a todo title.");

        setValidationError(errorMessage);

        if (errorMessage) return;

        try {
            await addTodo(values.title.trim());
            reset();
        } catch { }
    }

    const showNoTodosMessage = !loading && !fetchError && sortedTodos.length === 0;
    const disabled = loading || saving || !!fetchError;

    const todoItems = sortedTodos.map((todo) => (
        <TodoItem
            key={todo.id}
            todo={todo}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
            disabled={disabled}
        />
    ));
    return (
        <div className="todos-page">
            <div className="todos-header">
                <h2>My Todos</h2>
            </div>

            <div className="todos-controls">
                <label>
                    Sort by:
                    <select
                        value={sortBy}
                        onChange={handleSortChange}
                    >
                        <option value="id">ID</option>
                        <option value="title">Title</option>
                        <option value="completed">Completed</option>
                    </select>
                </label>

                <label>
                    Search by:
                    <select
                        value={searchBy}
                        onChange={handleSearchByChange}
                    >
                        <option value="id">ID</option>
                        <option value="title">Title</option>
                        <option value="completed">Status</option>
                    </select>
                </label>

                {searchBy === "completed" ? (
                    <select
                        value={searchValue}
                        onChange={handleSearchValueChange}
                    >
                        <option value="">All</option>
                        <option value="completed">Completed</option>
                        <option value="pending">Pending</option>
                    </select>
                ) : (
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchValue}
                        onChange={handleSearchValueChange}
                    />
                )}
            </div>

            {loading && <p>Loading...</p>}

            {fetchError && (
                <>
                    <p className="error">{fetchError}</p>
                    <button onClick={retry} disabled={loading || saving}>
                        Retry
                    </button>
                </>
            )}

            {showNoTodosMessage && <p>No todos found.</p>}

            <div className="todos-list">
                {todoItems}
            </div>

            {operationError && <p className="error">{operationError}</p>}

            <form className="add-todo" onSubmit={handleAdd}>
                <button type="submit" className="add-todo-btn" aria-label="Add todo" disabled={disabled} />
                <input
                    type="text"
                    name="title"
                    placeholder="Add a todo"
                    value={values.title}
                    onChange={handleChange}
                />
                {validationError && (
                    <p className="error">{validationError}</p>
                )}
            </form>

        </div>
    );
}

export default Todos;
