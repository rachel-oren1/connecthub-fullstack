export function filterItems(items, searchBy, searchValue) {
    const value = searchValue.trim().toLowerCase();

    if (!value) return items;

    return items.filter(item => {
        if (searchBy === "id") {
            return String(item.id) === value;
        }

        if (searchBy === "completed") {
            if (value === "completed") return item.completed;
            if (value === "pending") return !item.completed;
        }

        return String(item[searchBy] ?? "").toLowerCase().includes(value);
    });
}

export function sortItems(items, sortBy) {

    return [...items].sort((a, b) => {
        if (sortBy === "id") {
            return String(a.id).localeCompare(String(b.id), undefined, { numeric: true });
        }

        if (typeof a[sortBy] === "boolean") {
            return Number(a[sortBy]) - Number(b[sortBy]);
        }

        return String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? ""));
    });
}

export function buildEndpoint(endpoint, pageSize, pageNumber) {
    if (pageSize === null) return endpoint;
    return `${endpoint}&_page=${pageNumber}&_per_page=${pageSize}`;
}

export function mergeItems(prevItems, data) {
    const itemsById = new Map( prevItems.map(item => [String(item.id), item]));

    data.forEach(item => {
        itemsById.set(String(item.id), item);
    });

    return Array.from(itemsById.values());
}

export function validateRequiredFields(values, errorMessage) {
    if (Object.values(values).some(value => !value.trim())) {
        return errorMessage;
    }
    return "";
}