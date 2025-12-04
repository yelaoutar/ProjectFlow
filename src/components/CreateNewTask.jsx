import React from 'react';

export default function CreateNewTask() {
    return (
        <main className="flex-1 w-full py-12 sm:py-16">
            <div className="max-w-3xl mx-auto px-4">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-slate-900 dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">Create New Task</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Fill out the details below to add a new task to the project.</p>
                    </div>
                    <div className="bg-white dark:bg-background-dark/50 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                        <form className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="task-title">Task Title</label>
                                <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="task-title" placeholder="e.g., Design the new landing page" defaultValue="" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="description">Description</label>
                                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary min-h-32 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal" id="description" placeholder="Add a detailed description of the task..."></textarea>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="assign-to">Assign To</label>
                                    <select className="form-select appearance-none flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 bg-no-repeat bg-right-4 bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%2364748b%27%3e%3cpath%20d=%27M8%2011%202.5%205.5h11L8%2011Z%27/%3e%3c/svg%3e')] dark:bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%2394a3b8%27%3e%3cpath%20d=%27M8%2011%202.5%205.5h11L8%2011Z%27/%3e%3c/svg%3e')] placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="assign-to">
                                        <option value="">Select a team member</option>
                                        <option value="member1">Alex Johnson</option>
                                        <option value="member2">Maria Garcia</option>
                                        <option value="member3">James Smith</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="deadline">Deadline</label>
                                    <div className="relative">
                                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="deadline" type="date" />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="priority">Priority</label>
                                    <select className="form-select appearance-none flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 bg-no-repeat bg-right-4 bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%2364748b%27%3e%3cpath%20d=%27M8%2011%202.5%205.5h11L8%2011Z%27/%3e%3c/svg%3e')] dark:bg-[url('data:image/svg+xml,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2016%2016%27%20fill=%27%2394a3b8%27%3e%3cpath%20d=%27M8%2011%202.5%205.5h11L8%2011Z%27/%3e%3c/svg%3e')] placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="priority">
                                        <option value="">Select priority</option>
                                        <option value="high">High</option>
                                        <option value="medium">Medium</option>
                                        <option value="low">Low</option>
                                    </select>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="tags">Tags</label>
                                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="tags" placeholder="e.g., Design, Marketing" defaultValue="" />
                                </div>
                            </div>
                            <div className="flex flex-wrap items-start gap-3 pt-2">
                                <span className="flex items-center gap-2 py-1.5 px-3 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300">
                                    Design
                                    <button className="cursor-pointer" type="button">
                                        <span className="material-symbols-outlined text-base">close</span>
                                    </button>
                                </span>
                                <span className="flex items-center gap-2 py-1.5 px-3 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                                    Website
                                    <button className="cursor-pointer" type="button">
                                        <span className="material-symbols-outlined text-base">close</span>
                                    </button>
                                </span>
                            </div>
                            <div className="flex items-center justify-end gap-4 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-transparent text-slate-600 dark:text-slate-300 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-slate-100 dark:hover:bg-slate-800" type="button">
                                    <span className="truncate">Cancel</span>
                                </button>
                                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90" type="submit">
                                    <span className="truncate">Save Task</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
