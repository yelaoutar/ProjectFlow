import { useState, useEffect, useRef } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header';
import CreateNewTask from './components/CreateNewTask';
import Dashboard from './components/Dashboard';
import CreateNewProject from './pages/create-newProject';
import ViewTask from './pages/View-Task';
import Profile from './pages/Profile';
import Register from './pages/Register';
import Login from './pages/Login';
import PrivateRoute from './pages/ProtectedRoutes';
import { AuthContext } from './store/authContext';
import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import InvitationPage from './pages/InvitationPage';
import ChatRoom from './pages/chatRoom';
import { useDispatch, useSelector } from 'react-redux';
import { notificationActions } from './store/notifications';
import { chatNotificationActions } from './store/chatNotifications';
import { setProjects } from './store/projects';
import { getNotifications, markAllNotificationsRead } from './api/getNotifications';
import { io } from 'socket.io-client';
import Calendar from './components/Calendar';
function ProtectedLayout() {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);
  const socketRef = useRef(null);
  const dispatch = useDispatch();
  const unreadCount = useSelector((state) => state.notifications.unreadCount);
  const token = localStorage.getItem('token');


  useEffect(() => {
    if (!token) return;

    const fetchNotifications = async () => {
      try {
        const response = await getNotifications(token);
        dispatch(notificationActions.setNotifications(response.data));
      } catch (error) {
        console.error('Error fetching notifications:', error);
        dispatch(notificationActions.setLoading(false));
      }
    };

    fetchNotifications();
  }, [token, dispatch]);


  useEffect(() => {
    if (!token) return;

    const socket = io('http://localhost:3000', {
      auth: { token }
    });

    socket.on('connect', () => {
      console.log('Notification socket connected');
      socket.emit('joinUser');
    });

    socket.on('notification', (notification) => {
      console.log('New notification received:', notification);
      dispatch(notificationActions.addNotification({
        id: Date.now(),
        message: notification.message,
        is_read: false,
        created_at: new Date().toISOString()
      }));
      // Also refresh projects to get updated member data
      dispatch(setProjects.triggerRefresh());
    });

    // Listen for new chat messages (sent to user's personal room)
    socket.on('chatNotification', ({ projectId }) => {
      console.log('New chat message in project:', projectId);
      dispatch(chatNotificationActions.addUnreadMessage(projectId));
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [token, dispatch]);


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        if (showNotifications) {
          setShowNotifications(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifications]);

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead(token);
      dispatch(notificationActions.markAllAsRead());
    } catch (error) {
      console.error('Error marking notifications as read:', error);
    }
  };

  return (

    <PrivateRoute>
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display">
        <div ref={notificationRef}>
          <Header
            onNotificationClick={handleNotificationClick}
            showNotifications={showNotifications}
            notificationCount={unreadCount}
            onMarkAllRead={handleMarkAllRead}
          />
        </div>
        <Outlet />
      </div>
    </PrivateRoute>
  );
}

function App() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Routes>

      <Route path="/register" element={<Register />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />


      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/accept/:id" element={<InvitationPage />} />
        <Route path="/create-task" element={<CreateNewTask />} />
        <Route path="/create-project" element={<CreateNewProject />} />
        <Route path="/edit-project/:projectId" element={<CreateNewProject />} />
        <Route path="/view-task/:projectId" element={<ViewTask />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat/:projectId" element={<ChatRoom />} />
        <Route path="/calendar" element={<Calendar />} />
      </Route>
    </Routes>
  );
}

export default App;
