import React from 'react';
import { Bell, Check } from 'lucide-react';

const Notifications = () => {
    const notifications = [
        { id: 1, text: "New comment on TSK-1", time: "5m ago", read: false },
        { id: 2, text: "You were assigned to TSK-3", time: "1h ago", read: false },
        { id: 3, text: "Sprint 42 started", time: "2h ago", read: true },
    ];

    return (
        <div className="relative group">
            <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
            </button>

            <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-4 border-b border-border flex items-center justify-between">
                    <h3 className="font-semibold">Notifications</h3>
                    <button className="text-xs text-primary hover:underline">Mark all as read</button>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                    {notifications.map((notif) => (
                        <div key={notif.id} className={`p-4 border-b border-border last:border-0 hover:bg-secondary/20 transition-colors ${!notif.read ? 'bg-secondary/10' : ''}`}>
                            <div className="flex items-start gap-3">
                                <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${!notif.read ? 'bg-blue-500' : 'bg-transparent'}`} />
                                <div className="flex-1">
                                    <p className="text-sm leading-snug mb-1">{notif.text}</p>
                                    <span className="text-xs text-muted-foreground">{notif.time}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Notifications;
