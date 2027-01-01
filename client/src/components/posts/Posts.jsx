import { useState } from "react";
import usePosts from "../../hooks/usePosts";
import PostItem from "./PostItem";
import {
    useNavigate,
    useParams,
    useLocation
} from "react-router-dom";
import { buildResourcePath } from "../../utils/routeUtils";
import AddPostForm from "./AddPostForm";
import "./Posts.css";

function Posts() {
    const navigate = useNavigate();
    const location = useLocation();
    const { username, postId } = useParams();

    const postsPath = buildResourcePath(username, "posts");

    const allPostsPath = buildResourcePath(username, "posts", "all" );

    const showAllPosts = location.pathname === allPostsPath || location.pathname.startsWith(`${allPostsPath}/`);

    const selectedPostId = postId ?? null;

    const showComments = location.pathname.endsWith("/comments");

    const basePath = showAllPosts ? allPostsPath: postsPath;

    const [isAddPostOpen, setIsAddPostOpen] = useState(false);

    const {
        loading,
        error,
        operationError,
        clearOperationError,
        saving,
        retry,
        addPost,
        updatePost,
        deletePost,
        searchBy,
        searchValue,
        filteredItems: filteredPosts,
        handleSearchByChange,
        handleSearchValueChange,
        setSearchValue
    } = usePosts(showAllPosts);


    function getPostPath(id, ...segments) {
        const postSegments = showAllPosts ? ["all", id, ...segments] : [id, ...segments];

        return buildResourcePath( username, "posts", ...postSegments );
    }


    function handleViewChange(event) {
        setSearchValue("");

        const path = event.currentTarget.value === "all" ? allPostsPath : postsPath;

        navigate(path);
    }


    function handleSelectPost(id) {
        clearOperationError();
        if (selectedPostId === String(id)) {
            navigate(basePath);
        } else {
            navigate(getPostPath(id));
        }
    }


    function handleOpenAddPost() {
        clearOperationError();
        setIsAddPostOpen(true);
    }


    function handleCloseAddPost() {
        setIsAddPostOpen(false);
    }


    function handleToggleComments(id) {
        if (showComments && selectedPostId === String(id)) {
            navigate(getPostPath(id));
        } else {
            navigate(getPostPath(id, "comments"));
        }
    }


    async function handleDeletePost(id) {
        await deletePost(id);

        if (selectedPostId === String(id)) {
            navigate(basePath);
        }
    }

    const disabled = loading || saving || !!error;

    const postItems = filteredPosts.map(post => (
        <PostItem
            key={post.id}
            post={post}
            isSelected={selectedPostId === String(post.id)}
            showComments={
                showComments &&
                selectedPostId === String(post.id)
            }
            onSelect={handleSelectPost}
            onUpdate={updatePost}
            onDelete={handleDeletePost}
            onToggleComments={handleToggleComments}
            operationError={operationError}
            clearOperationError={clearOperationError}
            disabled={disabled}
        />
    ));


    const noPostsFound =!loading && !error && filteredPosts.length === 0;

    const pageTitle = showAllPosts ? "All Posts" : "My Posts";

    return (
        <div className="posts-page">
            <div className="posts-page-header">
                <h2>{pageTitle}</h2>
                <div className="add-post-container">
                    <button
                        className="open-add-post"
                        onClick={handleOpenAddPost}
                        disabled={disabled}
                    >
                        <span>+</span>
                        Add Post
                    </button>
                </div>
            </div>


            <div className="posts-view">
                <button
                    value="my"
                    onClick={handleViewChange}
                    disabled={!showAllPosts}
                >
                    My Posts
                </button>


                <button
                    value="all"
                    onClick={handleViewChange}
                    disabled={showAllPosts}
                >
                    All Posts
                </button>
            </div>


            <div className="posts-controls">
                <label>
                    Search by:
                    <select
                        value={searchBy}
                        onChange={handleSearchByChange}
                    >
                        <option value="id">ID</option>
                        <option value="title">Title</option>
                    </select>
                </label>


                <input
                    type="text"
                    placeholder="Search posts..."
                    value={searchValue}
                    onChange={handleSearchValueChange}
                />
            </div>


            {loading && <p>Loading...</p>}


            {error && (
                <>
                    <p className="error">{error}</p>
                    <button onClick={retry} disabled={loading || saving}>
                        Retry
                    </button>
                </>
            )}


            {noPostsFound && <p>No posts found.</p>}


            <div className="posts-list">
                {postItems}
            </div>


            {isAddPostOpen && (
                <AddPostForm
                    addPost={addPost}
                    onClose={handleCloseAddPost}
                    operationError={operationError}
                    disabled={disabled}
                />)}
        </div>


    );
}


export default Posts;