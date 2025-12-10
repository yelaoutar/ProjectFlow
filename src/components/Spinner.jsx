import React from 'react';

export default function Spinner({ size = 'md', text = 'Loading...' }) {
    const sizeClasses = {
        sm: { container: 'gap-1', dot: 'w-2 h-2' },
        md: { container: 'gap-1.5', dot: 'w-3 h-3' },
        lg: { container: 'gap-2', dot: 'w-4 h-4' },
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <div className={`flex items-center ${sizeClasses[size].container}`}>
                <div
                    className={`${sizeClasses[size].dot} bg-primary rounded-full animate-bounce`}
                    style={{ animationDelay: '0ms', animationDuration: '600ms' }}
                ></div>
                <div
                    className={`${sizeClasses[size].dot} bg-primary rounded-full animate-bounce`}
                    style={{ animationDelay: '150ms', animationDuration: '600ms' }}
                ></div>
                <div
                    className={`${sizeClasses[size].dot} bg-primary rounded-full animate-bounce`}
                    style={{ animationDelay: '300ms', animationDuration: '600ms' }}
                ></div>
            </div>
            {text && (
                <p className="text-secondary-text dark:text-gray-400 text-sm font-medium animate-pulse">
                    {text}
                </p>
            )}
        </div>
    );
}

