export function buildResourcePath(username, resource, ...segments) {
    return ["", username, resource, ...segments]
        .map(segment => encodeURIComponent(String(segment)))
        .join("/");
}