export default function SuccessDialogue({
    isOpen = false,
    title = "Success!",
    message = "Operation completed successfully!",
    icon = "check_circle",
    iconBgColor = "bg-green-100 dark:bg-green-900/50",
    iconColor = "text-green-600 dark:text-green-400",
    primaryButtonText = "Continue",
    secondaryButtonText,
    onPrimaryClick,
    onSecondaryClick,
    onClose
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-900/30 dark:bg-black/50 backdrop-blur-sm">
            <div className="w-full max-w-md mx-auto">
                <div className="flex flex-col items-center text-center p-8 sm:p-10 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/70 shadow-2xl shadow-gray-300/50 dark:shadow-black/50">
                    {onClose && (
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    )}
                    <div className={`flex items-center justify-center w-16 h-16 rounded-full ${iconBgColor} mb-6`}>
                        <span className={`material-symbols-outlined text-4xl ${iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">{title}</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">{message}</p>
                    <div className="flex flex-col sm:flex-row w-full gap-3">
                        <button
                            onClick={onPrimaryClick}
                            className="flex w-full sm:w-auto flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors"
                        >
                            <span className="truncate">{primaryButtonText}</span>
                        </button>
                        {secondaryButtonText && (
                            <button
                                onClick={onSecondaryClick}
                                className="flex w-full sm:w-auto flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 text-gray-700 dark:text-gray-300 bg-gray-200 dark:bg-gray-700/50 text-sm font-bold leading-normal tracking-wide hover:bg-gray-300/70 dark:hover:bg-gray-700 transition-colors"
                            >
                                <span className="truncate">{secondaryButtonText}</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}