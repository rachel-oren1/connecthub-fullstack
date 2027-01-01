import useAuth from "./useAuth";
import useCollection from "./useCollection";
import { removeRelatedItems } from "../services/collectionService";

function useAlbums() {
    const { user } = useAuth();

    const endpoint = user?.id == null ? null : `/albums?userId=${user.id}`;

    const collection = useCollection("albums", endpoint);

    function addAlbum(title) {
        const newAlbum = { userId: String(user.id), title };

        return collection.addItem(newAlbum);
    }

    function deleteAlbum(id) {
        return collection.deleteItem(id, async albumId => {
            await removeRelatedItems("photos", "albumId", albumId);
        });
    }

    return {
        ...collection,
        albums: collection.items,
        addAlbum,
        deleteAlbum
    };
}

export default useAlbums;