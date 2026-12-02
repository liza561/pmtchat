export const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return "Last seen unknown";

    const date = new Date(lastSeen);

    if (Number.isNaN(date.getTime())) {
        return "Last seen unknown";
    }

    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Last seen just now";
    if (minutes < 60) return `Last seen ${minutes}m ago`;
    if (hours < 24) return `Last seen ${hours}h ago`;

    if (days === 1) return "Last seen yesterday";

    return `Last seen ${date.toLocaleDateString()}`;
};