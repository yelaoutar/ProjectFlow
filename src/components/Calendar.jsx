import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import Spinner from './Spinner';

const PROJECT_COLORS = [
    { bg: 'bg-blue-500', light: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-500' },
    { bg: 'bg-purple-500', light: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-500' },
    { bg: 'bg-emerald-500', light: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-500' },
    { bg: 'bg-amber-500', light: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-500' },
    { bg: 'bg-teal-500', light: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-300', border: 'border-teal-500' },
    { bg: 'bg-rose-500', light: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-700 dark:text-rose-300', border: 'border-rose-500' },
];

export default function Calendar() {
    const projects = useSelector((state) => state.projects.projects);
    const isLoading = useSelector((state) => state.projects.isLoading);
    const [currentDate, setCurrentDate] = useState(new Date());

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDayOfMonth = getFirstDayOfMonth(currentMonth, currentYear);
    const daysInPrevMonth = getDaysInMonth(currentMonth - 1, currentYear);

    const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
    const goToToday = () => setCurrentDate(new Date());

    const calendarDays = useMemo(() => {
        const days = [];
        for (let i = firstDayOfMonth - 1; i >= 0; i--) {
            days.push({ day: daysInPrevMonth - i, isCurrentMonth: false, date: new Date(currentYear, currentMonth - 1, daysInPrevMonth - i) });
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push({ day: i, isCurrentMonth: true, date: new Date(currentYear, currentMonth, i) });
        }
        const remainingDays = 42 - days.length;
        for (let i = 1; i <= remainingDays; i++) {
            days.push({ day: i, isCurrentMonth: false, date: new Date(currentYear, currentMonth + 1, i) });
        }
        return days;
    }, [currentMonth, currentYear, daysInMonth, firstDayOfMonth, daysInPrevMonth]);

    const projectColors = useMemo(() => {
        const colorMap = {};
        projects.forEach((project, index) => {
            colorMap[project.id] = PROJECT_COLORS[index % PROJECT_COLORS.length];
        });
        return colorMap;
    }, [projects]);

    const isToday = (date) => {
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        return checkDate.getTime() === today.getTime();
    };

    const isStartDate = (project, date) => {
        const createdAt = new Date(project.created_at);
        createdAt.setHours(0, 0, 0, 0);
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        return checkDate.getTime() === createdAt.getTime();
    };

    const isEndDate = (project, date) => {
        const dueDate = new Date(project.due_date);
        dueDate.setHours(0, 0, 0, 0);
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        return checkDate.getTime() === dueDate.getTime();
    };

    const getProjectsForDate = (date) => {
        return projects.filter(project => isStartDate(project, date) || isEndDate(project, date));
    };

    if (isLoading) {
        return (
            <main className="flex-1 flex items-center justify-center h-full bg-background-light dark:bg-background-dark">
                <Spinner size="lg" text="Loading projects..." />
            </main>
        );
    }

    return (
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-[1400px] mx-auto flex flex-col h-full">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-3">
                                <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                                    {monthNames[currentMonth]} {currentYear}
                                </h2>
                                <div className="flex gap-1">
                                    <button onClick={prevMonth} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors">
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    <button onClick={nextMonth} className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </div>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">Track your project timelines and deadlines</p>
                        </div>
                        <button onClick={goToToday} className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium transition-colors">
                            <span className="material-symbols-outlined text-[20px]">today</span>
                            <span>Today</span>
                        </button>
                    </div>

                    {/* Legend */}
                    {projects.length > 0 && (
                        <div className="flex flex-wrap gap-3 mb-4">
                            {projects.map(project => (
                                <div key={project.id} className="flex items-center gap-2 text-sm">
                                    <div className={`w-3 h-3 rounded-full ${projectColors[project.id]?.bg}`}></div>
                                    <span className="text-slate-600 dark:text-slate-400">{project.name}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Calendar Grid */}
                    <div className="flex flex-col bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex-1 overflow-hidden">
                        {/* Days Header */}
                        <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="py-3 text-center text-sm font-semibold text-slate-500 uppercase tracking-wide">{day}</div>
                            ))}
                        </div>

                        {/* Calendar Body */}
                        <div className="grid grid-cols-7 flex-1 divide-x divide-y divide-slate-200 dark:divide-slate-700">
                            {calendarDays.map((dayInfo, index) => {
                                const dayProjects = getProjectsForDate(dayInfo.date);
                                const isTodayDate = isToday(dayInfo.date);
                                return (
                                    <div
                                        key={index}
                                        className={`p-2 min-h-[100px] md:min-h-[120px] relative group transition-colors
                                            ${!dayInfo.isCurrentMonth ? 'bg-slate-50/30 dark:bg-slate-900/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}
                                            ${isTodayDate ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                                    >
                                        <div className="flex items-center justify-between">
                                            {isTodayDate ? (
                                                <>
                                                    <span className="flex items-center justify-center w-7 h-7 bg-primary text-white rounded-full font-bold shadow-md shadow-blue-500/30">{dayInfo.day}</span>
                                                    <span className="text-[10px] font-bold text-primary uppercase">Today</span>
                                                </>
                                            ) : (
                                                <span className={`font-medium ${dayInfo.isCurrentMonth ? 'text-slate-700 dark:text-slate-300 font-bold' : 'text-slate-400'}`}>{dayInfo.day}</span>
                                            )}
                                        </div>
                                        <div className="mt-1 space-y-1 overflow-hidden">
                                            {dayProjects.slice(0, 3).map(project => {
                                                const colors = projectColors[project.id];
                                                const isStart = isStartDate(project, dayInfo.date);
                                                const isEnd = isEndDate(project, dayInfo.date);
                                                return (
                                                    <div
                                                        key={project.id}
                                                        className={`text-xs px-2 py-1 font-medium truncate cursor-pointer hover:opacity-80 flex items-center gap-1
                                                            ${colors?.light} ${colors?.text} border-l-2 ${colors?.border} rounded-md`}
                                                        title={`${project.name}${isStart ? ' (Start)' : ''}${isEnd ? ' (Due)' : ''}`}
                                                    >
                                                        {isStart && <span className="material-symbols-outlined text-[12px]">play_arrow</span>}
                                                        {isEnd && <span className="material-symbols-outlined text-[12px]">flag</span>}
                                                        <span className="truncate">{project.name}</span>
                                                    </div>
                                                );
                                            })}
                                            {dayProjects.length > 3 && (
                                                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">+{dayProjects.length - 3} more</div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}