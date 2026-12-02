
export function resolveFileUrl(content, senderIp, localPort) {
    try {
        const info = JSON.parse(content);

        if (info.fileId) {
            return {
                fileId: info.fileId,
                fileName: info.fileName || 'file',
                type: info.type || 'file',
                senderIp: senderIp,
                port: info.port || localPort,
                preferLocal: true,
            };
        }
    } catch {
        // Not JSON, treat as plain content.
    }

    if (content?.startsWith('data:')) {
        return {
            fileId: null,
            url: content,
            fileName: 'file',
            type: 'image',
        };
    }

    if (content?.startsWith('http')) {
        return {
            fileId: null,
            url: content,
            fileName: 'file',
            type: 'image',
        };
    }

    return null;
}

export function normalizeReply(reply) {
    if (!reply) return null;

    if (typeof reply === 'string') {
        try {
            return JSON.parse(reply);
        } catch {
            return null;
        }
    }

    return reply;
}

export function getReplySender(reply, users = []) {
    const senderId = reply?.sender_id;

    // First, try to resolve the actual username from the users list
    const user = users.find((u) =>
        u.device_id === senderId ||
        u.id === senderId ||
        u.user_id === senderId
    );

    const name =
        user?.username ||
        user?.name ||
        user?.display_name;

    // Don't display UUIDs as usernames
    if (name && !/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(name)) {
        return name;
    }

    const storedName = reply?.sender_name || reply?.senderName;

    if (storedName && !/^[0-9a-f]{8}-[0-9a-f-]{27,}$/i.test(storedName)) {
        return storedName;
    }

    return "Unknown User";
}




export function formatTime(ts) {
    if (!ts) return '';

    try {
        const d = new Date(ts);

        if (isNaN(d.getTime())) return '';

        const now = new Date();

        const time = d.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit'
        });

        if (d.toDateString() === now.toDateString()) {
            return time;
        }

        const date = d.toLocaleDateString([], {
            day: '2-digit',
            month: 'short',
            year: d.getFullYear() !== now.getFullYear()
                ? 'numeric'
                : undefined
        });

        return `${date}, ${time}`;
    } catch {
        return '';
    }
}

export function getLocalIp() {
    return null;
}
