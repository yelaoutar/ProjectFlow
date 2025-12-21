import React, { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setHeaderViews } from '../store/headerViews';
const { setShowOtherTabs } = setHeaderViews;

const getProjectIdFromPath = (pathname) => {
    const match = pathname.match(/\/(view-task|chat)\/(\d+)/);
    return match ? match[2] : null;
};

const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
};

export default function Header({ onNotificationClick, showNotifications, notificationCount, onMarkAllRead }) {
    const profile = useSelector((state) => state.profile.profile);
    const dispatch = useDispatch();
    const showOtherTabs = useSelector((state) => state.headerViews?.showOtherTabs ?? false);
    const notifications = useSelector((state) => state.notifications.notifications);
    const unreadMessages = useSelector((state) => state.chatNotifications.unreadMessages);
    const navigate = useNavigate();
    const activeProjectId = useSelector((state) => state.activeProject.activeProject);
    const location = useLocation();
    const projectId = getProjectIdFromPath(location.pathname) || activeProjectId;


    const chatUnreadCount = projectId ? (unreadMessages[projectId] || 0) : 0;

    useEffect(() => {
        if (location.pathname === '/') {
            dispatch(setShowOtherTabs(false));
        } else if (location.pathname.startsWith('/view-task/') || location.pathname.startsWith('/chat/') || location.pathname.startsWith('/create-task')) {
            dispatch(setShowOtherTabs(true));
        }
    }, [location.pathname, dispatch]);

    return (
        <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-[96%] mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-4 text-slate-900 dark:text-slate-50">
                        <div className="size-6 text-primary">
                            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                            </svg>
                        </div>
                        <h2 className="text-slate-900 dark:text-slate-50 text-lg font-bold leading-tight tracking-[-0.015em]">ProjectFlow</h2>
                    </div>
                    <div className="flex flex-1 justify-end gap-4">
                        <div className="hidden sm:flex items-center gap-6">
                            <Link onClick={() => dispatch(setShowOtherTabs(false))} className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary" to="/">Dashboard</Link>
                            <Link className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary" to="/roadmap">Roadmap</Link>
                            <Link className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary" to="/calendar">Calendar</Link>
                            {showOtherTabs && projectId && (
                                <>
                                    <Link className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary" to={`/view-task/${projectId}`}>Tasks</Link>
                                    <Link className="relative text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary" to={`/chat/${projectId}`}>
                                        Room
                                        {chatUnreadCount > 0 && (
                                            <span className="absolute -top-1 -right-3 flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                            </span>
                                        )}
                                    </Link>
                                </>
                            )}

                        </div>

                        <div className="relative">
                            <button
                                onClick={onNotificationClick}
                                className="relative flex items-center justify-center p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                                aria-label="Notifications"
                            >
                                <span className="material-symbols-outlined">notifications</span>
                                {notificationCount > 0 && (
                                    <span className="absolute top-1 right-1.5 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                    </span>
                                )}
                            </button>

                            {showNotifications && (
                                <div className="absolute right-0 top-12 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 z-50">
                                    <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</h3>
                                        {notificationCount > 0 && (
                                            <button
                                                onClick={onMarkAllRead}
                                                className="text-xs text-primary hover:underline"
                                            >
                                                Mark all as read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-96 overflow-y-auto">
                                        {notifications.length === 0 ? (
                                            <div className="p-6 text-center">
                                                <span className="material-symbols-outlined text-3xl text-slate-300 dark:text-slate-600">notifications_off</span>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">No notifications yet</p>
                                            </div>
                                        ) : (
                                            notifications.map(notif => (
                                                <div
                                                    key={notif.id}
                                                    className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors ${!notif.is_read ? 'bg-primary/5 dark:bg-primary/10' : ''}`}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${!notif.is_read ? 'bg-primary' : 'bg-transparent'}`}></div>
                                                        <div className="flex-1">
                                                            <p className="text-sm text-slate-900 dark:text-white">{notif.message}</p>
                                                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{getTimeAgo(notif.created_at)}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div
                            onClick={() => navigate('/profile')}
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 cursor-pointer bg-gray-200 dark:bg-gray-700 flex items-center justify-center"
                            style={{ backgroundImage: profile.profile_img ? `url("${profile.profile_img}")` : 'none' }}
                        >
                            {!profile.profile_img && (
                                <span className="material-symbols-outlined text-gray-400 text-xl">person</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
