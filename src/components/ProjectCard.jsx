import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setHeaderViews } from '../store/headerViews';
import { setActiveProject } from '../store/activeProject';
import { AuthContext } from '../store/authContext';
import getTasks from '../api/getTasks';

const { setShowOtherTabs } = setHeaderViews;

const ProjectCard = ({ id, title, course, dueDate, imageUrl, leaderName, leaderImage }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useContext(AuthContext);
  const [progress, setProgress] = useState(0);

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

  return (
    <div
      onClick={handleClick}
      className="flex flex-col gap-4 rounded-xl bg-white dark:bg-slate-900/50 p-4 border border-slate-200/80 dark:border-slate-800 hover:shadow-lg transition-all cursor-pointer hover:scale-[1.02]"
    >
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
  );
};

export default ProjectCard;
