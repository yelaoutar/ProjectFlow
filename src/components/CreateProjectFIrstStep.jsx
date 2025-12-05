export default function CreateProjectFIrstStep() {
    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-gray-200/50 dark:shadow-black/20">
            <div className="p-6 sm:p-8">
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Create a New Project</h1>
                    <p className="mt-2 text-base text-gray-500 dark:text-gray-400">Fill in the details to get started</p>
                </div>
                <div className="space-y-8">
                    <div>
                        <label className="flex flex-col">
                            <p className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Project Name</p>
                            <input className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2.5 text-base font-normal leading-normal text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20" placeholder="e.g., Final Year Thesis Presentation" />
                        </label>
                    </div>
                    <div>
                        <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 px-6 py-10 text-center">
                            <div className="flex flex-col items-center gap-2">
                                <p className="text-lg font-bold leading-tight tracking-[-0.015em] text-slate-800 dark:text-slate-200">Project Image (Optional)</p>
                                <p className="text-sm font-normal text-gray-500 dark:text-gray-400">Drag & drop an image here, or click to browse</p>
                            </div>
                            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <span className="truncate">Upload Image</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 px-6 sm:px-8 py-4">
                <div className="flex flex-1 flex-wrap justify-end gap-3">
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-transparent text-slate-800 dark:text-slate-200 text-base font-bold leading-normal tracking-[0.015em] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        <span className="truncate">Cancel</span>
                    </button>
                    <button
                        onClick={() => setActiveStep(2)}
                        className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors"
                    >
                        <span className="truncate">Next</span>
                    </button>
                </div>
            </div>
        </div>
    );
}