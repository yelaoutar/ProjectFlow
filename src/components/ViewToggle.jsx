import React, { useState } from 'react';

const ViewToggle = () => {
  const [activeView, setActiveView] = useState('Card View');

  return (
    <div className="flex mb-6">
      <div className="flex h-10 items-center justify-start rounded-lg bg-slate-200/60 dark:bg-slate-800 p-1">
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 py-1 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-900 has-[:checked]:shadow-sm has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">
          <span className="truncate">Card View</span>
          <input 
            checked={activeView === 'Card View'} 
            className="invisible w-0" 
            name="view-toggle" 
            type="radio" 
            value="Card View"
            onChange={(e) => setActiveView(e.target.value)}
          />
        </label>
        <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 py-1 has-[:checked]:bg-white dark:has-[:checked]:bg-slate-900 has-[:checked]:shadow-sm has-[:checked]:text-slate-900 dark:has-[:checked]:text-white text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">
          <span className="truncate">List View</span>
          <input 
            checked={activeView === 'List View'} 
            className="invisible w-0" 
            name="view-toggle" 
            type="radio" 
            value="List View"
            onChange={(e) => setActiveView(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
};

export default ViewToggle;
