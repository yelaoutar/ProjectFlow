import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CreateNewTask from './components/CreateNewTask';
import Dashboard from './components/Dashboard';
import CreateNewProject from './pages/create-newProject';
import ViewTask from './pages/View-Task';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const notificationRef = useRef(null);


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);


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
      <div ref={notificationRef}>
        <Header
          onNotificationClick={handleNotificationClick}
          showNotifications={showNotifications}
          notificationCount={notificationCount}
        />
      </div>
      <Routes>
        <Route path="/" element={
          <Dashboard
            onCreateProject={handleCreateProject}
            showCreateModal={showCreateModal}
            onCloseModal={() => setShowCreateModal(false)}
          />
        } />
        <Route path="/create-task" element={<CreateNewTask />} />
        <Route path="/create-project" element={<CreateNewProject />} />
        <Route path="/view-task" element={<ViewTask />} />
      </Routes>
    </div>
  );
}

export default App;
