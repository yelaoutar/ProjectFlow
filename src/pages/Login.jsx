import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../store/authContext";
import loginApi from '../api/loginApi';

export default function Login() {
    const { login } = useContext(AuthContext);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const email = fd.get('email');
        const password = fd.get('password');
        console.log(email, password);
        try {
            const response = await loginApi({ email, password });
            if (response.status === 200) {
                login(response.data.token);
                navigate('/');
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
    }

    return (
        <div className="antialiased font-display">
            <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
                <header className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 sm:px-10">
                    <div className="flex items-center gap-3 text-[#0d131b] dark:text-slate-50">
                        <svg className="size-6 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                        </svg>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">ProjectFlow</h2>
                    </div>
                </header>
                <div className="w-full max-w-6xl p-4 md:p-8 ">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                        <div className="hidden md:flex flex-col items-center justify-center p-8 mt-10">
                            <div className="w-full aspect-square rounded-xl flex items-center justify-center">
                                <div className="w-full bg-center bg-no-repeat bg-cover aspect-auto rounded-none flex-1 h-full" data-alt="An abstract illustration of people collaborating around a computer screen with charts and graphs, representing teamwork and project management." style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAeUdhXUZCngPuwsYg_Zf3Z5tAS0PPHIIrmfisx3GYATS4iqf3WSAEWbXQ7MI5pbbOmLPdW2FTgJ5MSDpeE3ll6k3HadvVyQQLE5z7NYm8T8vxS-zPG57OQbs3wLvhGuOTcyqQ1VzcXtSQ7W83u5tOGsuxKbpfP0CCnDi1_6dqIJnoSix0U_iwj85oQQftprVol1VRNBry_Ohit6eEcZnYy5oNYYw_FyKvxrusN6sRq7tGthyqjzXCnkUWsQeHPWfCDXFnZbp4571g")', backgroundSize: 'contain' }}></div>
                            </div>
                            <div className="text-center mt-8">
                                <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">Simplify Your School Projects</p>
                                <p className="text-slate-500 dark:text-slate-400 mt-2">Organize, collaborate, and succeed together.</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center">
                            <div className="w-full max-w-md rounded-xl bg-white dark:bg-background-dark p-8 md:p-12 shadow-lg dark:border dark:border-slate-800">



                                <div className="flex flex-wrap justify-between gap-3 mb-6">
                                    <div className="flex w-full flex-col gap-1 text-center">
                                        <p className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">Sign in to your account</p>
                                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Manage your school projects all in one place.</p>
                                    </div>
                                </div>

                                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                                    {error && (
                                        <div className="p-3 text-sm text-red-500 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                            {error}
                                        </div>
                                    )}
                                    <label className="flex flex-col w-full">
                                        <p className="text-slate-800 dark:text-slate-200 text-base font-medium leading-normal pb-2">Email address</p>
                                        <input name="email" className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary dark:focus:border-primary h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-[15px] text-base font-normal leading-normal" placeholder="Enter your email address" type="email" />
                                    </label>

                                    <label className="flex flex-col w-full">
                                        <div className="flex justify-between items-baseline pb-2">
                                            <p className="text-slate-800 dark:text-slate-200 text-base font-medium leading-normal">Password</p>
                                            <p className="text-primary text-sm font-medium leading-normal underline cursor-pointer hover:text-primary/80">Forgot your password?</p>
                                        </div>
                                        <div className="flex w-full flex-1 items-stretch">
                                            <input name="password" className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:border-primary dark:focus:border-primary h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-[15px] pr-2 text-base font-normal leading-normal" placeholder="Enter your password" type="password" />

                                        </div>
                                    </label>

                                    <button className="flex items-center justify-center w-full h-14 px-6 mt-4 rounded-lg bg-primary text-white text-base font-bold leading-normal shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary/50 dark:focus:ring-offset-background-dark">Log In</button>

                                    <p className="text-slate-500 dark:text-slate-400 text-sm font-normal text-center mt-4">
                                        Don't have an account? <a onClick={() => navigate('/register')} className="font-bold text-primary underline hover:text-primary/80" href="#">Sign up</a>
                                    </p>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    );
}