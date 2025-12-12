import { io } from 'socket.io-client';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { chatNotificationActions } from '../store/chatNotifications';

export default function ChatRoom() {
    const { projectId: urlProjectId } = useParams();
    const projectId = Number(urlProjectId);
    const dispatch = useDispatch();
    const profile = useSelector((state) => state.profile.profile);
    const projects = useSelector((state) => state.projects.projects);
    const projectsLoading = useSelector((state) => state.projects.isLoading);
    const project = projects.find(p => p.id === projectId);
    const members = project?.project_member || [];
    const leader = project?.users;
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [socket, setSocket] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [messagesLoading, setMessagesLoading] = useState(true);
    const [onlineMembers, setOnlineMembers] = useState([]);
    const messagesEndRef = useRef(null);

    // Clear unread messages when entering the chat room
    useEffect(() => {
        if (projectId) {
            dispatch(chatNotificationActions.clearProjectUnread(projectId));
        }
    }, [projectId, dispatch]);


    const isLoading = projectsLoading || messagesLoading;

    const findUser = (userId) => {
        if (leader && leader.id === userId) {
            return leader;
        }
        const member = members.find(user => user.user_id === userId);
        return member?.users || null;
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        const newSocket = io('http://localhost:3000', {
            auth: { token }
        });

        newSocket.on('connect', () => {
            console.log('Socket connected:', newSocket.id);
            setIsConnected(true);
        });

        newSocket.on('disconnect', () => {
            console.log('Socket disconnected');
            setIsConnected(false);
        });

        setSocket(newSocket);

        return () => {
            newSocket.disconnect();
        };
    }, []);


    useEffect(() => {
        if (!socket || !isConnected || !projectId) return;

        socket.emit('joinProject', { projectId }, () => {
            console.log('Joined room');
        });

        // Get initial online members
        socket.emit('getOnlineMembers', projectId, (onlineIds) => {
            console.log('Online members:', onlineIds);
            setOnlineMembers(onlineIds);
        });

        socket.on('loadMessages', (loadedMessages) => {
            console.log('Messages loaded:', loadedMessages);
            setMessages(loadedMessages);
            setMessagesLoading(false);
        });

        socket.on('newMessage', (message) => {
            console.log('New message received:', message);
            setMessages((prev) => [...prev, message]);
        });

        socket.on('userOnline', ({ userId }) => {
            console.log('User came online:', userId);
            setOnlineMembers((prev) => {
                if (!prev.includes(userId)) {
                    return [...prev, userId];
                }
                return prev;
            });
        });

        socket.on('userOffline', ({ userId }) => {
            console.log('User went offline:', userId);
            setOnlineMembers((prev) => prev.filter(id => id !== userId));
        });

        socket.on('error', (error) => {
            console.error('Socket error:', error);
        });

        return () => {
            socket.off('loadMessages');
            socket.off('newMessage');
            socket.off('userOnline');
            socket.off('userOffline');
            socket.off('error');
        };
    }, [socket, isConnected, projectId]);

    const handleSendMessage = () => {
        if (!newMessage.trim() || !projectId || !socket) return;

        console.log('Sending message:', { projectId, content: newMessage });
        socket.emit('sendMessage', { projectId, content: newMessage });
        setNewMessage('');

        // Clear any unread notifications since user is active in chat
        dispatch(chatNotificationActions.clearProjectUnread(projectId));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    // Show loading while projects are being fetched
    if (projectsLoading) {
        return (
            <div className="font-display bg-background-light dark:bg-background-dark text-primary-text dark:text-white/90 w-full flex items-center justify-center" style={{ height: 'calc(100vh - 65px)' }}>
                <Spinner size="lg" text="Loading project..." />
            </div>
        );
    }

    // Check if there are no members in the project (excluding leader)
    // Leader can always access the chat, but show "no members" only if there are truly no other members
    const isLeader = leader && leader.id === profile?.id;
    const hasNoMembers = members.length === 0 && !isLeader;

    if (hasNoMembers) {
        return (
            <div className="font-display bg-background-light dark:bg-background-dark text-primary-text dark:text-white/90 w-full flex items-center justify-center" style={{ height: 'calc(100vh - 65px)' }}>
                <div className="flex flex-col items-center gap-6 p-8 max-w-md text-center">
                    <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-slate-400 dark:text-slate-500">group_off</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">No Team Members Yet</h2>
                        <p className="text-slate-500 dark:text-slate-400">
                            Invite members to your project to start chatting. The chat room will be available once you have team members.
                        </p>
                    </div>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                        <span className="material-symbols-outlined">arrow_back</span>
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-primary-text dark:text-white/90 w-full" style={{ height: 'calc(100vh - 65px)' }}>
            <div className="flex h-full">

                {/* Members Panel */}
                <div className="flex-1 bg-white dark:bg-zinc-900/50 p-6 flex flex-col">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-primary-text dark:text-white">{project?.title || 'Project Chat'}</h1>
                        <p className="text-secondary-text dark:text-gray-400 mt-1 text-sm">Team Members</p>
                    </div>

                    {/* Members List */}
                    <div className="flex flex-col gap-3">
                        {/* Leader */}
                        {leader && (
                            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border border-yellow-200 dark:border-yellow-800/50">
                                <div className="relative">
                                    <div
                                        className="w-12 h-12 rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700 flex items-center justify-center ring-2 ring-yellow-400 dark:ring-yellow-500"
                                        style={{ backgroundImage: leader.profile_img ? `url("${leader.profile_img}")` : 'none' }}
                                    >
                                        {!leader.profile_img && (
                                            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">person</span>
                                        )}
                                    </div>
                                    {/* Online indicator */}
                                    <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-900 ${onlineMembers.includes(leader.id) ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold text-primary-text dark:text-white truncate">{leader.full_name}</p>
                                        <span className="text-yellow-600 dark:text-yellow-400 text-lg">👑</span>
                                    </div>
                                    <p className="text-xs text-secondary-text dark:text-gray-400 truncate">{leader.email}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${onlineMembers.includes(leader.id) ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                                        {onlineMembers.includes(leader.id) ? 'Online' : 'Offline'}
                                    </span>
                                    <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">Leader</span>
                                </div>
                            </div>
                        )}

                        {/* Other Members */}
                        {members.map((member) => {
                            const user = member.users;
                            const isOnline = onlineMembers.includes(user?.id);
                            return (
                                <div key={member.user_id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700/50 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
                                    <div className="relative">
                                        <div
                                            className="w-12 h-12 rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700 flex items-center justify-center"
                                            style={{ backgroundImage: user?.profile_img ? `url("${user.profile_img}")` : 'none' }}
                                        >
                                            {!user?.profile_img && (
                                                <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">person</span>
                                            )}
                                        </div>
                                        {/* Online indicator */}
                                        <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-900 ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-primary-text dark:text-white truncate">{user?.full_name || 'Unknown'}</p>
                                        <p className="text-xs text-secondary-text dark:text-gray-400 truncate">{user?.email}</p>
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isOnline ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                                        {isOnline ? 'Online' : 'Offline'}
                                    </span>
                                </div>
                            );
                        })}

                        {members.length === 0 && (
                            <div className="text-center py-8 text-secondary-text dark:text-gray-400">
                                <span className="material-symbols-outlined text-4xl mb-2 block">group</span>
                                <p className="text-sm">No other members yet</p>
                            </div>
                        )}
                    </div>

                    {/* Online Summary */}
                    <div className="mt-auto pt-6">
                        <div className="flex items-center gap-2 text-sm text-secondary-text dark:text-gray-400">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            <span>{onlineMembers.length} member{onlineMembers.length !== 1 ? 's' : ''} online</span>
                        </div>
                    </div>
                </div>

                <div className="w-[420px] border-l border-gray-200 dark:border-zinc-800 flex flex-col bg-background-light dark:bg-background-dark">

                    <div className="p-4 border-b border-gray-200 dark:border-zinc-800 shrink-0 bg-white dark:bg-background-dark">
                        <h3 className="text-primary-text dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Project Discussion</h3>
                        <p className="text-secondary-text dark:text-gray-400 text-sm font-normal leading-normal pt-1">{messages.length} messages</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {isLoading ? (
                            <div className="flex items-center justify-center h-full">
                                <Spinner size="lg" text="Loading messages..." />
                            </div>
                        ) : messages.length === 0 ? (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-secondary-text dark:text-gray-400 text-sm">No messages yet. Start the conversation!</p>
                            </div>
                        ) : messages.map((msg) => {
                            const isOwnMessage = msg.user_id === profile?.id;
                            const msgUser = findUser(msg.user_id);
                            const isLeader = leader && leader.id === msg.user_id;
                            return (
                                <div key={msg.id} className={`flex items-start gap-3 ${isOwnMessage ? 'justify-end' : ''}`}>
                                    {!isOwnMessage && (
                                        <div className="relative">
                                            <div
                                                className="w-10 h-10 rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0"
                                                style={{ backgroundImage: msgUser?.profile_img ? `url("${msgUser.profile_img}")` : 'none' }}
                                            >
                                                {!msgUser?.profile_img && (
                                                    <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">person</span>
                                                )}
                                            </div>
                                            {isLeader && (
                                                <span className="absolute -top-1 -right-1 text-yellow-500 text-sm" title="Project Leader">👑</span>
                                            )}
                                        </div>
                                    )}
                                    <div className={`flex flex-col gap-1.5 ${isOwnMessage ? 'items-end' : 'items-start'}`}>
                                        <div className="flex items-center gap-2">
                                            {!isOwnMessage && (
                                                <p className="text-primary-text dark:text-white font-semibold text-sm flex items-center gap-1">
                                                    {msgUser?.full_name || 'User'}
                                                    {isLeader && (
                                                        <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-1.5 py-0.5 rounded-full font-medium">Leader</span>
                                                    )}
                                                </p>
                                            )}
                                            <p className="text-secondary-text/70 dark:text-gray-500 text-xs">
                                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </p>
                                            {isOwnMessage && (
                                                <p className="text-primary-text dark:text-white font-semibold text-sm">You</p>
                                            )}
                                        </div>
                                        <p className={`text-base font-normal leading-relaxed flex max-w-[280px] rounded-xl px-4 py-3 shadow-sm ${isOwnMessage
                                            ? 'rounded-tr-none bg-primary text-white'
                                            : 'rounded-tl-none bg-white dark:bg-zinc-800 text-primary-text dark:text-white/90'
                                            }`}>
                                            {msg.content}
                                        </p>
                                    </div>
                                    {isOwnMessage && (
                                        <div
                                            className="w-10 h-10 rounded-full bg-cover bg-center bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0"
                                            style={{ backgroundImage: profile?.profile_img ? `url("${profile.profile_img}")` : 'none' }}
                                        >
                                            {!profile?.profile_img && (
                                                <span className="material-symbols-outlined text-gray-500 dark:text-gray-400">person</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        {!isLoading && <div ref={messagesEndRef} />}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 border-t border-gray-200 dark:border-zinc-800 shrink-0 bg-white dark:bg-background-dark">
                        <div className="relative">
                            <input
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyDown={handleKeyPress}
                                className="w-full pl-4 pr-12 py-3 rounded-lg bg-light-ui dark:bg-zinc-800 border-transparent focus:border-primary focus:ring-2 focus:ring-primary/50 transition duration-200 text-primary-text dark:text-white placeholder:text-secondary-text/80 dark:placeholder:text-gray-500"
                                placeholder="Type your message here..."
                                type="text"
                            />
                            <button
                                onClick={handleSendMessage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
                            >
                                <span className="material-symbols-outlined text-xl">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}