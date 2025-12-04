import React from 'react';

const Sidebar = ({ isOpen, onClose, activePage, onNavigate, onLogout, isDarkMode, onToggleDarkMode }) => {
  const handleNavClick = (page) => {
    onNavigate(page);
    onClose(); // Close sidebar on mobile after navigation
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}
      
      {/* Sidebar */}
      <aside className={`
        w-64 flex-shrink-0 bg-white dark:bg-slate-900/50 p-4 flex flex-col justify-between
        fixed lg:static inset-y-0 left-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-2 p-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">task_alt</span>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">ProManage</h1>
            </div>
            {/* Close button for mobile */}
            <button 
              onClick={onClose}
              className="lg:hidden p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">close</span>
            </button>
          </div>
          <div className="flex flex-col gap-2">
            <button 
              onClick={() => handleNavClick('home')}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activePage === 'home' 
                  ? 'bg-primary/10 dark:bg-primary/20 text-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="material-symbols-outlined">home</span>
              <p className="text-sm font-medium leading-normal">Home</p>
            </button>
            <button 
              onClick={() => handleNavClick('projects')}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activePage === 'projects' 
                  ? 'bg-primary/10 dark:bg-primary/20 text-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="material-symbols-outlined">folder</span>
              <p className="text-sm font-medium leading-normal">Projects</p>
            </button>
            <button 
              onClick={() => handleNavClick('profile')}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activePage === 'profile' 
                  ? 'bg-primary/10 dark:bg-primary/20 text-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="material-symbols-outlined">person</span>
              <p className="text-sm font-medium leading-normal">Profile</p>
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {/* Dark mode toggle */}
          <button 
            onClick={onToggleDarkMode}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined">
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
            <p className="text-sm font-medium leading-normal">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </p>
          </button>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <p className="text-sm font-medium leading-normal">Logout</p>
          </button>
          
          <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
            <div className="flex gap-3">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCB4xUpfQrYuwixEpTgbBfAG5Pc4DS5nIOf7un_YG9p0MVS7fFbqCnk6jflGAp8gkBldttkFzDRyG6lxKojVsAUtA0NaEIdcfUYatBh8fJ6SfOKNXk4EWXpBmFp1bah5NEQuxnwhkw8CxNm-S71QxgYlmtxt-XIIQFx9OxBj5YrJdTQNFK2zAlIbW1nLAlKjOwYZCqvUgxIkJXVkLw2a7HUzWKbrKsgcnk5K-hzOsluLuCKSGxxAFs8kzCut4deZKzDjlOhImkavw0")'}}
              ></div>
              <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-white text-sm font-medium leading-normal">Jessica Smith</h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal">j.smith@university.edu</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
