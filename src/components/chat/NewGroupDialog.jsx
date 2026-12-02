
import React, { useState } from 'react';
import UserAvatar from '../UserAvatar';

export default function NewGroupDialog({
    allUsers,
    deviceId: myDeviceId = '',
    mode,
    activeGroup,
    onClose,
    onCreate,
    onAddMember
}) {
    const [groupName, setGroupName] = useState('');
    const [selected, setSelected] = useState(new Set());

    const toggle = (id) => {
        setSelected(prev => {
            const next = new Set(prev);

            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }

            return next;
        });
    };

    const available = (allUsers || []).filter(
        user => user.id !== myDeviceId
    );

    const handleCreate = () => {
        if (!groupName.trim() || selected.size === 0) return;

        const ids = Array.from(selected);

        const names = ids.map(
            id => available.find(user => user.id === id)?.username || 'User'
        );

        onCreate(groupName.trim(), ids, names);
    };

    const handleAdd = () => {
        const id = Array.from(selected)[0];

        if (!id) return;

        const user = available.find(user => user.id === id);

        if (user) {
            onAddMember(user.id, user.username);
        }
    };

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
            onClick={onClose}
        >
            <div
                className="w-full min-w-85 max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl [&>h4]:text-base [&>h4]:font-semibold [&>h4]:text-slate-800 [&>p]:mt-2 [&>p]:text-sm [&>p]:leading-6 [&>p]:text-slate-500"
                onClick={e => e.stopPropagation()}
            >
                <h4>
                    {mode === 'add' ? 'Add Member' : 'New Group'}
                </h4>

                {mode !== 'add' && (
                    <input
                        placeholder="Group name…"
                        value={groupName}
                        onChange={e => setGroupName(e.target.value)}
                        className="mb-3 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400"
                        autoFocus
                    />
                )}

                <div className="max-h-60 overflow-y-auto">
                    {available.length === 0 && (
                        <p className="text-[13px] text-slate-400">
                            No users available
                        </p>
                    )}

                    {available.map(user => (
                        <label
                            key={user.id}
                            className="flex cursor-pointer items-center gap-2.5 py-1.5"
                        >
                            <input
                                type={mode === 'add' ? 'radio' : 'checkbox'}
                                name="member"
                                checked={selected.has(user.id)}
                                onChange={() => toggle(user.id)}
                            />

                            <UserAvatar
                                name={user.username}
                                size={28}
                                avatarUrl={user.avatar_path}
                            />

                            <span className="text-[13px] text-slate-700">
                                {user.username}
                            </span>
                        </label>
                    ))}
                </div>

                <div className="mt-5 flex justify-end gap-2">
                    <button
                        className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 p-2 rounded-lg"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    {mode === 'add' ? (
                        <button
                            className="bg-indigo-600 text-white hover:bg-indigo-700 p-2 rounded-lg"
                            onClick={handleAdd}
                            disabled={selected.size === 0}
                        >
                            Add
                        </button>
                    ) : (
                        <button
                            className="bg-indigo-600 text-white hover:bg-indigo-700 p-2 rounded-lg"
                            onClick={handleCreate}
                            disabled={!groupName.trim() || selected.size === 0}
                        >
                            Create
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
