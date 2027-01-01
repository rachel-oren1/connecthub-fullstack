import useAuth from "./useAuth";
import useCollection from "./useCollection";
import { removeRelatedItems } from "../services/collectionService";

function usePosts(showAllPosts) {
    const { user } = useAuth();

    const endpoint = user?.id == null ? null : showAllPosts ? "/posts" : `/posts?userId=${user.id}`;

    const collection = useCollection("posts", endpoint);

    function addPost(title, body) {
        const newPost = { userId: String(user.id), name: user.name, title, body };
        return collection.addItem(newPost);
    }

    function deletePost(id) {
        return collection.deleteItem(id, async postId => {
            await removeRelatedItems("comments", "postId", postId);
        });
    }

    return {
        ...collection,
        posts: collection.items,
        addPost,
        updatePost: collection.updateItem,
        deletePost
    };
}

export default usePosts;