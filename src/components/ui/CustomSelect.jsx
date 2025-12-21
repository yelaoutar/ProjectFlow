import React, { useState, useRef, useEffect } from 'react';

const CustomSelect = ({ options, value, onChange, placeholder = "Select an option", disabled = false, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            <button
                type="button"
                onClick={() => !disabled && setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-200 shadow-sm
                    ${disabled ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60' : 'bg-white dark:bg-gray-800 cursor-pointer hover:border-primary/50'}
                    ${isOpen ? 'border-primary ring-4 ring-primary/10' : 'border-gray-200 dark:border-gray-700'}
                    text-slate-900 dark:text-white
                `}
                disabled={disabled}
            >
                <span className={`block truncate ${!selectedOption ? 'text-slate-500' : ''}`}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <span className={`material-symbols-outlined text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`}>
                    expand_more
                </span>
            </button>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xl max-h-60 overflow-auto animate-fade-in-up origin-top">
                    {options.length === 0 ? (
                        <div className="p-4 text-center text-sm text-slate-500">No options available</div>
                    ) : (
                        <ul className="py-1">
                            {options.map((option) => (
                                <li key={option.value}>
                                    <button
                                        type="button"
                                        onClick={() => handleSelect(option.value)}
                                        className={`w-full text-left px-4 py-3 text-sm transition-colors flex flex-col gap-0.5
                                            ${option.value === value ? 'bg-primary/5 text-primary font-medium' : 'text-slate-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}
                                        `}
                                    >
                                        <span className="truncate">{option.label}</span>
                                        {option.subLabel && (
                                            <span className="text-xs text-slate-400 font-normal truncate">{option.subLabel}</span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default CustomSelect;
