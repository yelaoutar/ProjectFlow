import FormProfile from "../components/FormProfile";
export default function Profile() {
    return (
        <main className="flex-1 w-full py-12 sm:py-16">
            <div className="max-w-3xl mx-auto px-4">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-2 text-center">
                        <h1 className="text-slate-900 dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">Profile &amp; Settings</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Manage your profile information and application settings.</p>
                    </div>
                    <div className="bg-white dark:bg-background-dark/50 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                        <FormProfile />
                    </div>
                </div>
            </div>
        </main>
    );
}