import { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import { setHeaderViews } from '../store/headerViews';
import { setActiveProject } from '../store/activeProject';
import { projectEditModeActions } from '../store/projectEditMode';
import { AuthContext } from '../store/authContext';
import getTasks from '../api/getTasks';

import { Tilt } from './ui/TiltSpotlight';

const { setShowOtherTabs } = setHeaderViews;

const ProjectCard = ({ id, title, course, dueDate, imageUrl, leaderName, leaderImage, leaderId, project }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useContext(AuthContext);
  const [progress, setProgress] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  // Get current user ID from token
  const currentUserId = useMemo(() => {
    if (!token) return null;
    try {
      const decoded = jwtDecode(token);
      return decoded.id || decoded.userId || decoded.sub;
    } catch {
      return null;
    }
  }, [token]);

  // Check if current user is the leader
  const isLeader = currentUserId === leaderId;

  // Fetch tasks and calculate progress
  useEffect(() => {
    const fetchAndCalculateProgress = async () => {
      if (!id || !token) return;
      try {
        const response = await getTasks(token, id);
        const tasks = Array.isArray(response.data) ? response.data : response.data.tasks || [];

        if (tasks.length > 0) {
          const doneTasks = tasks.filter(t => {
            const status = (t.status || 'TO-DO').toUpperCase();
            return status === 'DONE' || status === 'COMPLETED';
          }).length;
          setProgress(Math.round((doneTasks / tasks.length) * 100));
        } else {
          setProgress(0);
        }
      } catch (error) {
        console.error('Error fetching tasks for progress:', error);
        setProgress(0);
      }
    };
    fetchAndCalculateProgress();
  }, [id, token]);
  const handleClick = () => {
    dispatch(setShowOtherTabs(true));
    dispatch(setActiveProject.setActiveProject(id));
    navigate(`/view-task/${id}`);
  };

  const handleModifyClick = (e) => {
    e.stopPropagation();
    setShowMenu(false);
    dispatch(projectEditModeActions.setEditMode(project));
    navigate(`/edit-project/${project.id}`);
  };

  const handleMenuToggle = (e) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  return (
    <Tilt
      onClick={handleClick}
      rotationFactor={6}
      isRevese
      className="relative flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900/50 p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg cursor-pointer group overflow-hidden"
    >


      <div className="relative z-20 flex flex-col gap-4 h-full">
        {/* 3-dots menu - only for leader */}
        {isLeader && (
          <div className="absolute top-3 right-3 z-30">
            <button
              onClick={handleMenuToggle}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-700 transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">more_vert</span>
            </button>
            {showMenu && (
              <div className="absolute right-0 mt-1 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-40">
                <button
                  onClick={handleModifyClick}
                  className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">edit</span>
                  Modify Project
                </button>
              </div>
            )}
          </div>
        )}

        <div
          className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
          style={{ backgroundImage: `url("${imageUrl}")` }}
        ></div>
        <div className="flex flex-col gap-1">
          <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">{title}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">{course}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Due: {dueDate}</p>
        </div>

        {/* Creator/Leader info */}
        <div className="flex items-center gap-2">
          {leaderImage ? (
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center bg-no-repeat border-2 border-white dark:border-slate-800 shadow-sm"
              style={{ backgroundImage: `url("${leaderImage}")` }}
            ></div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-sm">
              <span className="material-symbols-outlined text-sm text-gray-500 dark:text-gray-400">person</span>
            </div>
          )}
          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium">{leaderName || 'Unknown'}</p>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex gap-6 justify-between items-center">
            <p className="text-slate-600 dark:text-slate-300 text-xs font-medium leading-normal">Progress</p>
            <p className="text-slate-600 dark:text-slate-300 text-xs font-medium">{progress}%</p>
          </div>
          <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2">
            <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      </div>
    </Tilt>
  );
};

export default ProjectCard;
