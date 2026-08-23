export function extractTimestampFromUUIDv7(uuid) {
    // Remove hyphens and take the first 12 hex chars (48 bits = timestamp in ms)
    const hex = uuid.replace(/-/g, "").slice(0, 12);
    const ms = parseInt(hex, 16);
    return new Date(ms);
}
//# sourceMappingURL=validate.js.map