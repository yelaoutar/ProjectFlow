import React from 'react';
import Sidebar from './Sidebar';
import Notifications from './Notifications';

const Layout = ({ children }) => {
    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-auto">
                <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-4">
                        <h1 className="text-lg font-semibold">Sprint Board</h1>
                        <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">Sprint 42</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Notifications />
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-medium text-sm border border-border">
                            JD
                        </div>
                    </div>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
