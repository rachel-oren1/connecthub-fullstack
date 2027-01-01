import useAuth from "./useAuth";
import useAlbums from "./useAlbums";
import useCollection from "./useCollection";

const PHOTOS_PER_PAGE = 10;

function usePhotos(albumId) {

    const { user } = useAuth();
    const albumsCollection = useAlbums();

    const isOwner = user?.id != null &&
        albumsCollection.albums.some(album =>
            String(album.id) === String(albumId) &&
            String(album.userId) === String(user.id)
        );

    const endpoint = isOwner ? `/photos?albumId=${albumId}` : null;

    const collection = useCollection("photos", endpoint, PHOTOS_PER_PAGE);

    function addPhoto(photo) {
        return collection.addItem({ ...photo, albumId: String(albumId) });
    }

    const accessDenied = !albumsCollection.loading && !albumsCollection.error && !isOwner;

    const loading = albumsCollection.loading || collection.loading;

    const error = albumsCollection.error || collection.error || (accessDenied ? "You do not have access to this album." : "");

    const retry = albumsCollection.error? albumsCollection.retry: collection.retry;

    return {
        ...collection,

        photos: isOwner ? collection.items : [],
        loading,
        error,
        accessDenied,
        retry,
        addPhoto,
        updatePhoto: collection.updateItem,
        deletePhoto: collection.deleteItem
    };
}

export default usePhotos;