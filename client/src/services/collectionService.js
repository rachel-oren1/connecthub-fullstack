import {
    getData,
    postData,
    patchData,
    deleteData
} from "./api";

export function getItems(endpoint) {
    return getData(endpoint);
}

export function createItem(resource, data) {
    return postData(`/${resource}`, data);
}

export function editItem(resource, id, changes) {
    return patchData(`/${resource}/${id}`, changes);
}

export function removeItem(resource, id) {
    return deleteData(`/${resource}/${id}`);
}

export async function removeRelatedItems(resource, field, id) {
    const items = await getItems(`/${resource}?${field}=${id}`);

    for (const item of items) {
        await removeItem(resource, item.id);
    }
}