import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ title, course, dueDate, progress, imageUrl }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate('/view-task');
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
