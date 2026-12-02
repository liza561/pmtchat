
import React from 'react';

export default function ChatBubble({
    children,
    isMine,
    time,
    status,
    starred = false
}) {
    const tickColor =
        status === "read"
            ? "text-sky-500"
            : "text-slate-400";

    return (
        <div
            className={`relative min-w-0 max-w-full rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed shadow-[0_2px_8px_rgba(30,41,59,0.035)] ring-1 ring-inset
                transition-shadow duration-200 hover:shadow-[0_4px_14px_rgba(30,41,59,0.06)]
                ${isMine
                    ? "rounded-br-md bg-sky-100 text-[#334155] ring-[#BAE0FD]"
                    : "rounded-bl-md bg-white text-[#334155] ring-[#E9EDF3]"
                }
            `}
        >
            <div className="whitespace-pre-wrap break-words">
                {children}
            </div>

            {time && (
                <div className="mt-1.5 flex items-center justify-end gap-1.5">
                    {starred && (
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="shrink-0 text-amber-500"
                            aria-label="Starred message"
                            title="Starred message"
                        >
                            <path d="M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 17.57l-5.9 3.11 1.13-6.58-4.78-4.66 6.6-.96L12 2.5z" />
                        </svg>
                    )}

                    <span className="text-[10px] font-medium tracking-wide text-[#94A3B8]">
                        {time}
                    </span>

                    {isMine && (
                        <span
                            className={`inline-flex items-center ${tickColor}`}
                            title={
                                status === "read"
                                    ? "Read"
                                    : status === "delivered"
                                        ? "Delivered"
                                        : "Sent"
                            }
                        >
                            {status === "delivered" || status === "read" ? (
                                <svg
                                    width="16"
                                    height="12"
                                    viewBox="0 0 16 12"
                                    fill="none"
                                >
                                    <path
                                        d="M1 6L4.5 9.5L10 2"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M6 6L9.5 9.5L15 2"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <span className="text-[12px]">✓</span>
                            )}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
