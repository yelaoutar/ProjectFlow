
import React, { useState } from 'react';
import registerApi from '../api/registerApi';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../store/authContext';
import { useContext } from 'react';
export default function Register() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            const response = await registerApi(formData);
            console.log(response);
            if (response.status === 201) {
                login(response.data.token);
                navigate('/');
            }


        } catch (err) {
            console.error("API Error:", err);
            setError(err.response.data.message);
        }
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-[#2D3748] dark:text-gray-200">
            <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden p-4 sm:p-6 lg:p-8">
                <header className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 sm:px-10">
                    <div className="flex items-center gap-3 text-[#0d131b] dark:text-slate-50">
                        <svg className="size-6 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
                        </svg>
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">ProjectFlow</h2>
                    </div>
                </header>
                <main className="w-full max-w-md">
                    <div className="bg-white dark:bg-background-dark/80 backdrop-blur-sm rounded-xl shadow-lg p-8 md:p-10 border border-gray-200 dark:border-gray-800">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold tracking-tight text-[#2D3748] dark:text-slate-50">Create Your Account</h1>
                            <p className="mt-2 text-base text-[#A0AEC0] dark:text-gray-400">Manage your school projects efficiently.</p>
                        </div>
                        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                            {error && (
                                <div className="p-3 text-sm text-red-500 bg-red-100 dark:bg-red-900/30 rounded-lg">
                                    {error}
                                </div>
                            )}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium text-[#2D3748] dark:text-gray-300" htmlFor="full-name">Full Name</label>
                                    <div className="relative mt-2">
                                        <span className="material-symbols-outlined pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A0AEC0]">person</span>
                                        <input
                                            className="form-input block w-full rounded-lg border-gray-200 bg-[#F7F8FA] dark:bg-gray-800 dark:border-gray-700 dark:text-slate-50 dark:placeholder:text-gray-500 py-3 pl-12 pr-4 text-base placeholder:text-[#A0AEC0] focus:border-primary focus:ring-primary focus:ring-opacity-50 transition duration-150 ease-in-out"
                                            id="full-name"
                                            name="fullName"
                                            placeholder="Enter your full name"
                                            required
                                            type="text"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-[#2D3748] dark:text-gray-300" htmlFor="email">Email Address</label>
                                    <div className="relative mt-2">
                                        <span className="material-symbols-outlined pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A0AEC0]">mail</span>
                                        <input
                                            autoComplete="email"
                                            className="form-input block w-full rounded-lg border-gray-200 bg-[#F7F8FA] dark:bg-gray-800 dark:border-gray-700 dark:text-slate-50 dark:placeholder:text-gray-500 py-3 pl-12 pr-4 text-base placeholder:text-[#A0AEC0] focus:border-primary focus:ring-primary focus:ring-opacity-50 transition duration-150 ease-in-out"
                                            id="email"
                                            name="email"
                                            placeholder="Enter your email address"
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-[#2D3748] dark:text-gray-300" htmlFor="password">Password</label>
                                    <div className="relative mt-2">
                                        <span className="material-symbols-outlined pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A0AEC0]">lock</span>
                                        <input
                                            autoComplete="new-password"
                                            className="form-input block w-full rounded-lg border-gray-200 bg-[#F7F8FA] dark:bg-gray-800 dark:border-gray-700 dark:text-slate-50 dark:placeholder:text-gray-500 py-3 pl-12 pr-12 text-base placeholder:text-[#A0AEC0] focus:border-primary focus:ring-primary focus:ring-opacity-50 transition duration-150 ease-in-out"
                                            id="password"
                                            name="password"
                                            placeholder="Enter your password"
                                            required
                                            type="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                        />
                                        <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#A0AEC0] hover:text-[#2D3748] dark:hover:text-slate-50" type="button">
                                            <span className="material-symbols-outlined">visibility_off</span>
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-[#2D3748] dark:text-gray-300" htmlFor="confirm-password">Confirm Password</label>
                                    <div className="relative mt-2">
                                        <span className="material-symbols-outlined pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A0AEC0]">lock</span>
                                        <input
                                            autoComplete="new-password"
                                            className="form-input block w-full rounded-lg border-gray-200 bg-[#F7F8FA] dark:bg-gray-800 dark:border-gray-700 dark:text-slate-50 dark:placeholder:text-gray-500 py-3 pl-12 pr-12 text-base placeholder:text-[#A0AEC0] focus:border-primary focus:ring-primary focus:ring-opacity-50 transition duration-150 ease-in-out"
                                            id="confirm-password"
                                            name="confirmPassword"
                                            placeholder="Confirm your password"
                                            required
                                            type="password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                        />
                                        <button className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#A0AEC0] hover:text-[#2D3748] dark:hover:text-slate-50" type="button">
                                            <span className="material-symbols-outlined">visibility_off</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <button className="group relative flex w-full justify-center rounded-lg border border-transparent bg-primary py-3 px-4 text-base font-semibold text-white shadow-md shadow-primary/30 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-colors duration-150 ease-in-out" type="submit">
                                    Create Account
                                </button>
                            </div>
                        </form>
                        <p className="mt-8 text-center text-sm text-[#A0AEC0] dark:text-gray-400">
                            Already have an account?
                            <a className="font-medium text-primary hover:text-primary/80" href="#">
                                Log In
                            </a>
                        </p>
                    </div>
                </main>
            </div>
        </div>
    )
}
