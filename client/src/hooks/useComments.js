import useAuth from "./useAuth";
import useCollection from "./useCollection";

function useComments(postId) {
    const { user } = useAuth();

    const endpoint = user?.id == null || postId == null
        ? null
        : `/comments?postId=${postId}`;

    const collection = useCollection("comments", endpoint);

    function addComment(body) {
        const newComment = {
            postId: String(postId), userId: String(user.id), name: user.name,
            email: user.email,
            body: body
        };

        return collection.addItem(newComment);
    }

    return {
        ...collection,
        comments: collection.items,
        addComment,
        updateComment: collection.updateItem,
        deleteComment: collection.deleteItem
    };
}

export default useComments;