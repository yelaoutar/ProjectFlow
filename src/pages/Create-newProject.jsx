import { useState } from "react"
import CreateProjectFIrstStep from "../components/CreateProjectFIrstStep";
import CreateProjectSecondStep from "../components/CreateProjectSecondStep";

export default function CreateNewProject() {
    const [activeStep, setActiveStep] = useState(1);

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#1f2937] dark:text-slate-200">
            <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
                <div className="w-full max-w-2xl">

                    <div className="mb-8">
                        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium">
                            <span
                                className={`cursor-pointer transition-colors ${activeStep === 1 ? 'text-primary dark:text-primary' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
                                onClick={() => setActiveStep(1)}
                            >
                                Step 1: Project Details
                            </span>
                            <span className="text-gray-400 dark:text-gray-500">/</span>
                            <span
                                className={`cursor-pointer transition-colors ${activeStep === 2 ? 'text-primary dark:text-primary' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}
                                onClick={() => setActiveStep(2)}
                            >
                                Step 2: Invite Members
                            </span>
                        </div>
                    </div>
                    {activeStep === 1 && (
                        <CreateProjectFIrstStep />
                    )}

                    {activeStep === 2 && (
                        <CreateProjectSecondStep />
                    )}
                </div>
            </div>
        </div>
    );
}