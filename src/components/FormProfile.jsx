export default function FormProfile() {

    return (
        <form className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                    <div className="relative group">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-24" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDpRB1bj8KxwGBTolJvH6untJA7PCSQU45xTJopF8EiPt5XK-ZS0gR4mX3Akh6WUKAYdRGv4tsG1zLOjKuxTXe_tRig17Q-mY9t4G23vNyTvyIxeiWeL0iseWAr0FpfuL0CnjxNzAFLZkP-6LxNozlmGFNY1-d64MazAMXTdNEYrBoJfwYcQEg2DKaOKyUpD-_CJ1MhWJ51HKmX1SUttoqdyaHtidY0t8o_rMGWryR5PmnREpQXvavXpFbrnJ7y3w2ZXnPMFboOIJ8")' }}></div>
                        <button className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" type="button">
                            <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                        </button>
                    </div>
                </div>
                <div className="flex-grow w-full">
                    <div className="flex flex-col gap-2">
                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" for="full-name">Full Name</label>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="full-name" placeholder="Enter your full name" value="Alex Johnson" />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" for="email">Email Address</label>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="email" placeholder="Enter your email" type="email" value="alex.johnson@school.edu" />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" for="role">Role / Major</label>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="role" placeholder="e.g., Computer Science" value="Project Lead" />
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" for="bio">Bio</label>
                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary min-h-28 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal" id="bio" placeholder="Tell us a little about yourself...">Senior student focused on collaborative design and development projects. Passionate about creating intuitive user experiences.</textarea>
            </div>

            <div className="flex items-center justify-end gap-4 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-transparent text-slate-600 dark:text-slate-300 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-slate-100 dark:hover:bg-slate-800" type="button">
                    <span className="truncate">Cancel</span>
                </button>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90" type="submit">
                    <span className="truncate">Save Changes</span>
                </button>
            </div>
        </form>
    )
}