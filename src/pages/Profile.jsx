import FormProfile from "../components/FormProfile";
import { useState } from "react";

export default function Profile() {
    const [updated, setUpdated] = useState(false);

    return (
        <main className="flex-1 w-full py-12 sm:py-16">
            <div className="max-w-3xl mx-auto px-4">
                {updated && (
                    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 lg:p-8 bg-gray-900/30 dark:bg-black/50 backdrop-blur-sm pointer-events-none">
                        <div className="w-full max-w-sm mx-auto mt-16">
                            <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/80 shadow-2xl shadow-gray-300/50 dark:shadow-black/50 pointer-events-auto">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/50 flex-shrink-0">
                                    <span className="material-symbols-outlined text-xl text-green-600 dark:text-green-400" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900 dark:text-white">Profile updated successfully!</p>
                                </div>
                                <button className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors flex-shrink-0" onClick={() => setUpdated(false)}>
                                    <span className="material-symbols-outlined text-xl">close</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-slate-900 dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">Profile &amp; Settings</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Manage your profile information and application settings.</p>
                    </div>
                    <div className="bg-white dark:bg-background-dark/50 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                        <FormProfile setUpdated={setUpdated} />
                    </div>
                </div>
            </div>
        </main>
    );
}