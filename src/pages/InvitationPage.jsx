import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { receiveInvitation } from '../api/receiveInvitation';
import { setProjects } from '../store/projects';
import axios from 'axios';
import Spinner from '../components/Spinner';

export default function InvitationPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const token = localStorage.getItem('token');
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [response, setResponse] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await receiveInvitation(id, token);
                setResponse(res);
            } catch (err) {
                const status = err.response?.status;
                const message = err.response?.data?.error;

                if (status === 403) {
                    setError({ type: 'unauthorized', message: message || 'This invitation is not for you' });
                } else if (status === 400) {
                    setError({ type: 'already_accepted', message: message || 'This invitation has already been accepted' });
                } else if (status === 404) {
                    setError({ type: 'not_found', message: message || 'Invitation not found' });
                } else {
                    setError({ type: 'unknown', message: 'Something went wrong' });
                }
                console.log(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, token]);
    const handleAnswer = async (status) => {
        if (isProcessing) return;
        setIsProcessing(true);
        try {
            const res = await axios.post(`http://localhost:3000/api/accept/${id}`, { status }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(res);

            dispatch(setProjects.triggerRefresh());
            navigate('/');
        } catch (error) {
            setError({ type: 'unknown', message: error.response?.data?.error || 'Something went wrong' });
            console.log(error);
            setIsProcessing(false);
        }
    }

    if (loading) {
        return (
            <div className="font-display">
                <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark">
                    <Spinner size="lg" text="Loading invitation..." />
                </div>
            </div>
        );
    }


    if (error) {
        return (
            <div className="font-display">
                <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark px-4">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg ring-1 ring-slate-200/50 dark:bg-slate-900 dark:ring-slate-800/50 sm:p-10">
                        <div className="flex flex-col items-center gap-6 text-center">
                            <div className="flex size-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                                <span className="material-symbols-outlined text-3xl text-red-600 dark:text-red-400">
                                    {error.type === 'unauthorized' ? 'block' : error.type === 'already_accepted' ? 'check_circle' : 'error'}
                                </span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                                    {error.type === 'unauthorized' && 'Access Denied'}
                                    {error.type === 'already_accepted' && 'Already Accepted'}
                                    {error.type === 'not_found' && 'Not Found'}
                                    {error.type === 'unknown' && 'Error'}
                                </h1>
                                <p className="text-base text-slate-500 dark:text-slate-400">{error.message}</p>
                            </div>
                            <button
                                onClick={() => navigate('/')}
                                className="flex h-12 w-full max-w-xs cursor-pointer items-center justify-center rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-primary/90"
                            >
                                Go to Dashboard
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }


    if (!response) {
        return null;
    }
    return (
        <div className="font-display">
            <div className="relative flex min-h-screen w-full flex-col items-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
                <main className="flex flex-1 items-center justify-center w-full px-4 py-10">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg ring-1 ring-slate-200/50 dark:bg-slate-900 dark:ring-slate-800/50 sm:p-10">
                        <div className="flex flex-col items-center gap-6">
                            <div className="flex items-center justify-center">
                                <div className="overflow-visible">
                                    {response.user.profile_img ? (
                                        <div
                                            className="flex size-16 items-center justify-center rounded-full border-4 border-white bg-cover bg-center bg-no-repeat dark:border-slate-900"
                                            style={{ backgroundImage: `url("${response.user.profile_img}")` }}
                                        ></div>
                                    ) : (
                                        <div className="flex size-16 items-center justify-center rounded-full border-4 border-white bg-gray-200 dark:bg-gray-700 dark:border-slate-900">
                                            <span className="material-symbols-outlined text-2xl text-gray-500 dark:text-gray-400">person</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="flex flex-col gap-5 text-center">
                                <h1 className="text-2xl font-bold tracking-tight text-slate-600 dark:text-slate-400">You're invited to collaborate on</h1>
                                <div className="flex flex-col gap-2">
                                    <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-slate-50">{response.project.name}</p>
                                    <p className="text-base font-normal leading-normal text-slate-500 dark:text-slate-400">{response.user.full_name} has invited you to join this project.</p>
                                </div>
                            </div>
                            <div className="flex w-full max-w-md flex-col-reverse gap-3 pt-4 sm:flex-row">
                                <button onClick={() => handleAnswer("DECLINED")} disabled={isProcessing} className={`flex h-12 grow cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-slate-200/70 text-base font-bold leading-normal tracking-[0.015em] text-slate-800 transition-colors hover:bg-slate-300/70 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    <span className="truncate">{isProcessing ? 'Processing...' : 'Decline'}</span>
                                </button>
                                <button onClick={() => handleAnswer("ACCEPTED")} disabled={isProcessing} className={`flex h-12 grow cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary text-base font-bold leading-normal tracking-[0.015em] text-slate-50 transition-colors hover:bg-primary/90 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                    <span className="truncate">{isProcessing ? 'Processing...' : 'Accept Invitation'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}