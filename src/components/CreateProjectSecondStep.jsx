import { useState, useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../store/authContext";
import sendAnvitation from "../api/sendAnvitation";
import { setProjects } from "../store/projects";


export default function CreateProjectSecondStep() {
    const [isSaving, setIsSaving] = useState(false);
    const projectId = useSelector((state) => state.project.project.id);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { token } = useContext(AuthContext);
    const [emails, setEmails] = useState([]);
    const [email, setEmail] = useState('');

    const handleAddEmail = () => {
        if (email && !emails.includes(email)) {
            setEmails([...emails, email]);
            setEmail('');
        }
    };

    const handleRemoveEmail = (emailToRemove) => {
        setEmails(emails.filter(e => e !== emailToRemove));
    };
    const handleInvite = async () => {
        console.log('Project ID from Redux:', projectId);  // Debug
        setIsSaving(true);
        try {
            if (emails.length > 0 && projectId) {
                const response = await sendAnvitation(token, projectId, emails);
                console.log('Invitation sent:', response);
            }
            // Trigger refresh to reload projects on dashboard
            dispatch(setProjects.triggerRefresh());
            navigate('/');
        } catch (error) {
            console.error('Error sending invitation:', error);
        } finally {
            setIsSaving(false);
        }
    };


    return (
        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-lg shadow-gray-200/50 dark:shadow-black/20">
            <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex min-w-72 flex-col gap-2 mb-8">
                    <h1 className="text-gray-900 dark:text-white text-3xl font-black leading-tight tracking-tight">Invite your team</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Add members to your project by entering their email addresses. They will receive an invitation to join.</p>
                </div>
                <div className="flex flex-col sm:flex-row w-full items-end gap-4 mb-8">
                    <label className="flex flex-col flex-1 w-full">
                        <p className="text-gray-900 dark:text-white text-sm font-medium leading-normal pb-2">Member's Email</p>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddEmail())}
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-gray-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark h-12 placeholder:text-gray-400 dark:placeholder:text-gray-500 px-4 text-base font-normal leading-normal focus:border-primary dark:focus:border-primary"
                            placeholder="e.g., student@university.edu"
                        />
                    </label>
                    <button onClick={handleAddEmail} className="flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 text-sm font-bold leading-normal tracking-wide hover:bg-gray-900 dark:hover:bg-white transition-colors">
                        <span className="truncate">Add Member</span>
                    </button>
                </div>
                {emails.length > 0 && (
                    <div className="space-y-4">
                        <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Invited Members ({emails.length})</h3>
                        <ul className="space-y-3">
                            {emails.map((memberEmail, index) => (
                                <li key={index} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-background-light/50 dark:bg-background-dark/50 p-4">
                                    <span className="text-gray-700 dark:text-gray-300">{memberEmail}</span>
                                    <button
                                        onClick={() => handleRemoveEmail(memberEmail)}
                                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                    >
                                        <span className="material-symbols-outlined text-xl">close</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 px-6 sm:px-8 py-5 rounded-b-xl">
                <div className="flex flex-col sm:flex-row-reverse items-center justify-between gap-3">
                    <button
                        onClick={handleInvite}
                        disabled={isSaving || emails.length === 0}
                        className="flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="truncate">{isSaving ? 'Sending...' : 'Create Project & Send Invites'}</span>
                    </button>
                    <button
                        onClick={() => {
                            dispatch(setProjects.triggerRefresh());
                            navigate('/');
                        }}
                        className="flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 text-gray-600 dark:text-gray-300 text-sm font-bold leading-normal tracking-wide hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors"
                    >
                        <span className="truncate">Skip for now</span>
                    </button>
                </div>
            </div>
        </div>
    )
}