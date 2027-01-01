const BASE_URL = "http://localhost:3000";

function buildUrl(endpoint) {
    const cleanEndpoint = endpoint.replace(/^\/+/, "");
    return `${BASE_URL}/${cleanEndpoint}`;
}

async function request(endpoint, method, data) {
    const options = { method };

    if (data !== undefined) {
        options.headers = {"Content-Type": "application/json"};
        options.body = JSON.stringify(data);
    }

    const response = await fetch(buildUrl(endpoint), options);

    if (!response.ok) {
        const error = new Error(`Request failed: ${method} ${response.status}`);
        error.status = response.status;
        throw error;
    }

    return response.status === 204 ? null : response.json();
}

export function getData(endpoint) {
    return request(endpoint, "GET");
}

export function postData(endpoint, data) {
    return request(endpoint, "POST", data);
}

export function patchData(endpoint, data) {
    return request(endpoint, "PATCH", data);
}

export function deleteData(endpoint) {
    return request(endpoint, "DELETE");
}