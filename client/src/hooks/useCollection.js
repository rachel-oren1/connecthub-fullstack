import { useState, useEffect, useRef } from "react";
import {
    getItems,
    createItem,
    editItem,
    removeItem
} from "../services/collectionService";
import {
    filterItems,
    sortItems,
    buildEndpoint,
    mergeItems
} from "../utils/collectionUtils";


async function loadItems(runTime, pageNumber = 1, append = pageNumber !== 1) {
    const {
        setItems,
        setLoading,
        setFetchError,
        setNextPage
    } = runTime.stateSetters;

    const { resource, endpoint, pageSize } = runTime;
    const isPaginated = pageSize !== null;

    if (!runTime.isActive() || runTime.loading) return;

    runTime.loading = true;
    setLoading(true);
    setFetchError("");

    try {
        const response = await getItems(buildEndpoint(endpoint, pageSize, pageNumber));

        if (!runTime.isActive()) return;

        const data = isPaginated ? response.data : response;

        setItems(prevItems =>
            append ? mergeItems(prevItems, data) : data
        );

        setNextPage(isPaginated ? response.next : null);

        runTime.failedRequest = null;

    } catch (err) {
        if (runTime.isActive()) {
            runTime.failedRequest = { pageNumber, append };
            setFetchError(`Failed to load ${resource}.`);
        }
    } finally {
        runTime.loading = false;
        if (runTime.isActive()) setLoading(false);
    }
}

function useCollection(resource, endpoint, pageSize = null) {

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [fetchError, setFetchError] = useState("");
    const [operationError, setOperationError] = useState("");

    const [searchBy, setSearchBy] = useState("title");
    const [searchValue, setSearchValue] = useState("");
    const [sortBy, setSortBy] = useState("id");
    const [nextPage, setNextPage] = useState(null);

    const collectionRunTime = useRef(null);

    const hasMore = pageSize !== null && nextPage !== null;

    useEffect(() => {
        setItems([]);
        setFetchError("");
        setOperationError("");
        setSaving(false);
        setNextPage(endpoint && pageSize !== null ? 1 : null);
        if (!endpoint) {
            setLoading(false);
            return;
        }

        const runTime = {
            resource,
            endpoint,
            pageSize,
            stateSetters: {
                setItems,
                setLoading,
                setFetchError,
                setNextPage
            },
            loading: false,
            saving: false,
            failedRequest: null,
            isActive: () => collectionRunTime.current === runTime
        };

        collectionRunTime.current = runTime;

        loadItems(runTime);
        return () => {
            collectionRunTime.current = null;
        };

    }, [endpoint, resource, pageSize]);

    function getRunTime() {
        const runTime = collectionRunTime.current;

        if (runTime?.endpoint === endpoint && runTime?.resource === resource && runTime?.pageSize === pageSize) {
            return runTime;
        }

        return null;
    }

    function loadMore() {
        const runTime = getRunTime();
        if (!runTime || runTime.loading || runTime.saving || runTime.failedRequest || !hasMore)
            return;

        return loadItems(runTime, nextPage);
    }

    function retry() {
        const runTime = getRunTime();
        if (!runTime || runTime.loading || runTime.saving || !runTime.failedRequest) return;

        const { pageNumber, append } = runTime.failedRequest;
        return loadItems(runTime, pageNumber, append);
    }

    function clearOperationError() {
        setOperationError("");
    }

    async function runOperation(operation, errorMessage) {
        const runTime = getRunTime();

        if (!runTime || runTime.loading || runTime.saving ||
            runTime.failedRequest) {
            const message = "Operation is unavailable. Please try again.";

            setOperationError(message);
            throw new Error(message);
        }

        runTime.saving = true;
        setSaving(true);
        setOperationError("");

        try {
            return await operation(runTime);
        } catch (err) {
            if (runTime.isActive()) {
                setOperationError(errorMessage);
            }

            throw err;
        } finally {
            runTime.saving = false;

            if (runTime.isActive()) {
                setSaving(false);
            }
        }
    }

    function addItem(data) {
        return runOperation(async runTime => {
            const createdItem = await createItem(resource, data);

            if (runTime.isActive()) {
                setItems(prevItems => [...prevItems, createdItem]);
            }

            return createdItem;
        }, `Failed to add item to ${resource}.`);
    }

    function updateItem(id, changes) {
        return runOperation(async runTime => {
            const updatedItem = await editItem(resource, id, changes);

            if (runTime.isActive()) {
                setItems(prevItems => prevItems.map(item =>
                    String(item.id) === String(id) ? updatedItem : item
                ));
            }

            return updatedItem;
        }, `Failed to update item in ${resource}.`);
    }

    function deleteItem(id, beforeDelete = null) {
        return runOperation(async runTime => {

            if (beforeDelete) {
                await beforeDelete(id);
            }

            await removeItem(resource, id);

            if (!runTime.isActive()) return;

            setItems(prevItems => prevItems.filter(item =>
                String(item.id) !== String(id)
            ));

            if (hasMore) {
                await loadItems(runTime, nextPage - 1, true);
            }

        }, `Failed to delete item from ${resource}.`);
    }

    function handleSearchByChange(event) {
        setSearchBy(event.target.value);
        setSearchValue("");
    }

    function handleSearchValueChange(event) {
        setSearchValue(event.target.value);
    }

    function handleSortChange(event) {
        setSortBy(event.target.value);
    }

    const filteredItems = filterItems(items, searchBy, searchValue);

    const sortedItems = sortItems(filteredItems, sortBy);

    return {
        items,
        loading,
        error: fetchError,

        operationError,
        clearOperationError,
        saving,
        hasMore,
        loadMore,
        retry,

        addItem,
        updateItem,
        deleteItem,

        searchBy,
        searchValue,
        sortBy,

        filteredItems,
        sortedItems,

        handleSearchByChange,
        handleSearchValueChange,
        handleSortChange,
        setSearchValue
    };
}

export default useCollection;

