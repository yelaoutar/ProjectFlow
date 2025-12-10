import { useState } from "react"
import CreateProjectFIrstStep from "../components/CreateProjectFIrstStep";
import CreateProjectSecondStep from "../components/CreateProjectSecondStep";

export default function CreateNewProject() {
    const [activeStep, setActiveStep] = useState(1);
    const [isStep1Completed, setIsStep1Completed] = useState(false);

    const handleSetActiveStep = (step) => {
        // If step 1 is completed, don't allow going back to step 1
        if (step === 1 && isStep1Completed) {
            return;
        }
        setActiveStep(step);
    };

    const handleStep1Complete = (step) => {
        setIsStep1Completed(true);
        setActiveStep(step);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#1f2937] dark:text-slate-200">
            <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
                <div className="w-full max-w-2xl">

                    <div className="mb-8">
                        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium">
                            <span
                                className={`transition-colors ${activeStep === 1 ? 'text-primary dark:text-primary' : 'text-gray-400 dark:text-gray-500'} ${isStep1Completed ? 'cursor-not-allowed line-through opacity-50' : 'cursor-pointer hover:text-gray-600 dark:hover:text-gray-300'}`}
                                onClick={() => handleSetActiveStep(1)}
                            >
                                Step 1: Project Details {isStep1Completed && '✓'}
                            </span>
                            <span className="text-gray-400 dark:text-gray-500">/</span>
                            <span
                                className={`transition-colors ${activeStep === 2 ? 'text-primary dark:text-primary' : 'text-gray-400 dark:text-gray-500'}`}
                            >
                                Step 2: Invite Members
                            </span>
                        </div>
                    </div>
                    {activeStep === 1 && (
                        <CreateProjectFIrstStep setActiveStep={handleStep1Complete} />
                    )}

                    {activeStep === 2 && (
                        <CreateProjectSecondStep />
                    )}
                </div>
            </div>
        </div>
    );
}