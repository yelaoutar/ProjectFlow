import React, { useState } from 'react';
import { Plus, Calendar, MoreHorizontal, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import CreateTaskModal from './CreateTaskModal';

const ListView = ({ onToggleView }) => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('All');

    const allTasks = [
        { id: 1, title: 'Create Presentation Slides', date: 'Oct 28', assignee: 'https://i.pravatar.cc/150?u=1', assigneeName: 'Emily C.', status: 'In Progress' },
        { id: 4, title: 'Research Photosynthesis Process', date: 'Oct 22', assignee: 'https://i.pravatar.cc/150?u=4', assigneeName: 'Ben P.', status: 'Completed' },
        { id: 2, title: 'Draft Script for Presentation', date: 'Oct 25', assignee: 'https://i.pravatar.cc/150?u=2', assigneeName: 'Olivia C.', status: 'In Progress' },
        { id: 3, title: 'Design Handout for Class', date: 'Nov 1', assignee: 'https://i.pravatar.cc/150?u=3', assigneeName: 'David K.', status: 'To Do' },
        { id: 5, title: 'Practice Presentation Delivery', date: 'Nov 3', assignee: 'https://i.pravatar.cc/150?u=5', assigneeName: 'Emily C.', status: 'To Do' },
    ];

    const filteredTasks = activeTab === 'All'
        ? allTasks
        : allTasks.filter(task => task.status === activeTab);

    const getStatusColor = (status) => {
        switch (status) {
            case 'In Progress': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
            case 'To Do': return 'bg-gray-100 text-gray-700 border-gray-200';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-6xl mx-auto h-full flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-1">Tasks</h1>
                    <p className="text-muted-foreground">Track all the tasks for this project.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={onToggleView}
                        className="px-4 py-2 bg-white border border-border rounded-xl font-medium text-sm hover:bg-secondary transition-colors flex items-center gap-2"
                    >
                        <span className="w-4 h-4 bg-gray-800 rounded-sm"></span>
                        Board
                    </button>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm shadow-blue-200"
                    >
                        <Plus className="w-4 h-4" />
                        Create New Task
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-border/50 flex-1 flex flex-col overflow-hidden">
                {/* Tabs */}
                <div className="p-4 border-b border-border/50 flex items-center gap-2 overflow-x-auto">
                    {['All', 'In Progress', 'Completed'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "px-6 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
                                activeTab === tab
                                    ? "bg-white shadow-sm text-foreground border border-border"
                                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-auto">
                    <table className="w-full">
                        <thead className="bg-secondary/20 text-xs uppercase text-muted-foreground font-semibold tracking-wider">
                            <tr>
                                <th className="px-6 py-4 text-left">Task Title</th>
                                <th className="px-6 py-4 text-left">Assigned To</th>
                                <th className="px-6 py-4 text-left">Deadline</th>
                                <th className="px-6 py-4 text-left">Status</th>
                                <th className="px-6 py-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {filteredTasks.map((task) => (
                                <tr key={task.id} className="group hover:bg-secondary/20 transition-colors">
                                    <td className="px-6 py-4 font-medium">{task.title}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={task.assignee} alt={task.assigneeName} className="w-8 h-8 rounded-full object-cover" />
                                            <span className="text-sm text-muted-foreground">{task.assigneeName}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-muted-foreground">{task.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={cn("px-3 py-1 rounded-full text-xs font-medium border", getStatusColor(task.status))}>
                                            {task.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Card View */}
                <div className="md:hidden p-4 space-y-4 overflow-y-auto">
                    {filteredTasks.map((task) => (
                        <div key={task.id} className="bg-white border border-border rounded-xl p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-3">
                                <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-medium border", getStatusColor(task.status))}>
                                    {task.status}
                                </span>
                                <button className="text-muted-foreground">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                            </div>
                            <h3 className="font-medium mb-3">{task.title}</h3>
                            <div className="flex items-center justify-between text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <img src={task.assignee} alt={task.assigneeName} className="w-6 h-6 rounded-full object-cover" />
                                    <span>{task.assigneeName}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    <span>{task.date}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <CreateTaskModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
        </div>
    );
};

export default ListView;
