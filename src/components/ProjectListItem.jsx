import { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import { setHeaderViews } from '../store/headerViews';
import { setActiveProject } from '../store/activeProject';
import { projectEditModeActions } from '../store/projectEditMode';
import { AuthContext } from '../store/authContext';
import getTasks from '../api/getTasks';

const { setShowOtherTabs } = setHeaderViews;

const ProjectListItem = ({ id, title, course, dueDate, imageUrl, leaderName, leaderImage, leaderId, project }) => {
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
    <div
      onClick={handleClick}
      className="relative flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:shadow-lg transition-all cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
    >
      {/* Project Image */}
      <div
        className="w-16 h-16 flex-shrink-0 bg-center bg-no-repeat bg-cover rounded-lg"
        style={{ backgroundImage: `url("${imageUrl}")` }}
      ></div>

      {/* Project Info */}
      <div className="flex-1 min-w-0">
        <p className="text-slate-900 dark:text-white text-base font-medium leading-normal truncate">{title}</p>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">{course}</p>
      </div>

      {/* Leader */}
      <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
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
        <p className="text-slate-600 dark:text-slate-300 text-xs font-medium whitespace-nowrap">{leaderName || 'Unknown'}</p>
      </div>

      {/* Due Date */}
      <div className="hidden md:flex flex-col items-end flex-shrink-0 w-24">
        <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">Due</p>
        <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{dueDate}</p>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-1 w-32 flex-shrink-0">
        <div className="flex justify-between items-center">
          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium">Progress</p>
          <p className="text-slate-600 dark:text-slate-300 text-xs font-medium">{progress}%</p>
        </div>
        <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-2">
          <div className="h-2 rounded-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* 3-dots menu - only for leader */}
      {isLeader && (
        <div className="relative flex-shrink-0">
          <button
            onClick={handleMenuToggle}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">more_vert</span>
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-20">
              <button
                onClick={handleModifyClick}
                className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200  flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">edit</span>
                Modify Project
              </button>
            </div>
          )}
        </div>
      )}

      {/* Arrow */}
      <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 flex-shrink-0">chevron_right</span>
    </div>
  );
};

export default ProjectListItem;

