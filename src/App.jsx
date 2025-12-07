import { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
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

function App() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const notificationRef = useRef(null);
  const location = useLocation();
  const { isAuthenticated } = useContext(AuthContext);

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

  const handleCreateProject = () => {
    setShowCreateModal(true);
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (notificationCount > 0) {
      setNotificationCount(0);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display">
      {location.pathname !== '/register' && location.pathname !== '/login' && (
        <div ref={notificationRef}>
          <Header
            onNotificationClick={handleNotificationClick}
            showNotifications={showNotifications}
            notificationCount={notificationCount}
          />
        </div>
      )}
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />


        <Route path="/" element={
          <PrivateRoute>
            <Dashboard
              onCreateProject={handleCreateProject}
              showCreateModal={showCreateModal}
              onCloseModal={() => setShowCreateModal(false)}
            />
          </PrivateRoute>
        } />
        <Route path="/create-task" element={<PrivateRoute><CreateNewTask /></PrivateRoute>} />
        <Route path="/create-project" element={<PrivateRoute><CreateNewProject /></PrivateRoute>} />
        <Route path="/view-task" element={<PrivateRoute><ViewTask /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default App;
