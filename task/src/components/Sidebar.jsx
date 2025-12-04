import React from 'react';
import { LayoutDashboard, CheckSquare, Folder, Calendar, Settings, HelpCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: false },
        { icon: CheckSquare, label: 'Tasks', active: true },
        { icon: Folder, label: 'Files', active: false },
        { icon: Calendar, label: 'Calendar', active: false },
    ];

    return (
        <div className="w-64 border-r border-border bg-card h-screen flex flex-col justify-between p-4">
            <div>
                <div className="flex items-center gap-3 mb-8 px-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex-shrink-0"></div>
                    <div className="flex flex-col overflow-hidden">
                        <span className="font-bold text-sm truncate">Biology Presentation</span>
                        <span className="text-xs text-muted-foreground truncate">School Project</span>
                    </div>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item, index) => (
                        <a
                            key={index}
                            href="#"
                            className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                item.active
                                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>

            <div className="space-y-4">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-10 px-4 rounded-xl font-medium transition-colors shadow-sm shadow-blue-200 dark:shadow-none">
                    Invite Members
                </button>

                <div className="space-y-1 pt-4 border-t border-border">
                    <a href="#" className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                        <HelpCircle className="w-5 h-5" />
                        Help
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
