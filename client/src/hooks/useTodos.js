import useAuth from "./useAuth";
import useCollection from "./useCollection";

function useTodos() {
    const { user } = useAuth();

    const endpoint = user?.id != null
        ? `/todos?userId=${user.id}`
        : null;

    const collection = useCollection("todos", endpoint);

    function addTodo(title) {
        const newTodo = {
            userId: String(user.id), title,
            completed: false
        };

        return collection.addItem(newTodo);
    }

    return {
        ...collection,
        todos: collection.items,
        addTodo,
        updateTodo: collection.updateItem,
        deleteTodo: collection.deleteItem
    };
}

export default useTodos;