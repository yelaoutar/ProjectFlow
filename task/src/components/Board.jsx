import React, { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';
import TaskCard from './TaskCard';
import CreateTaskModal from './CreateTaskModal';

const Board = ({ onToggleView }) => {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [tasks, setTasks] = useState([
        { id: 'TSK-1', title: 'Design system implementation', priority: 'high', comments: 3, attachments: 1, assignee: 'JD', status: 'todo' },
        { id: 'TSK-2', title: 'Setup project repository', priority: 'high', comments: 0, attachments: 0, assignee: 'JD', status: 'done' },
        { id: 'TSK-3', title: 'Create authentication flow', priority: 'medium', comments: 5, attachments: 2, assignee: 'JD', status: 'todo' },
        { id: 'TSK-4', title: 'API integration for user profile', priority: 'low', comments: 1, attachments: 0, assignee: 'JD', status: 'inprogress' },
    ]);

    const columns = [
        { id: 'todo', title: 'To Do' },
        { id: 'inprogress', title: 'In Progress' },
        { id: 'done', title: 'Done' },
    ];

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Board</h1>
                <div className="flex gap-3">
                    <button
                        onClick={onToggleView}
                        className="px-4 py-2 bg-white border border-border rounded-xl font-medium text-sm hover:bg-secondary transition-colors flex items-center gap-2"
                    >
                        <span className="w-4 h-4 border-2 border-gray-800 rounded-sm"></span>
                        List
                    </button>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm shadow-blue-200"
                    >
                        <Plus className="w-4 h-4" />
                        New Task
                    </button>
                </div>
            </div>

            <div className="flex gap-6 h-full overflow-x-auto pb-4">
                {columns.map((column) => (
                    <div key={column.id} className="flex-shrink-0 w-80 flex flex-col h-full bg-secondary/30 rounded-xl p-4 border border-border/50">
                        <div className="flex items-center justify-between mb-4 px-1">
                            <div className="flex items-center gap-2">
                                <h2 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">{column.title}</h2>
                                <span className="bg-secondary text-secondary-foreground text-xs font-medium px-2 py-0.5 rounded-full">
                                    {tasks.filter(t => t.status === column.id).length}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <button className="p-1 hover:bg-background rounded-md transition-colors text-muted-foreground hover:text-foreground">
                                    <Plus className="w-4 h-4" />
                                </button>
                                <button className="p-1 hover:bg-background rounded-md transition-colors text-muted-foreground hover:text-foreground">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 min-h-0 pr-1">
                            {tasks
                                .filter((task) => task.status === column.id)
                                .map((task) => (
                                    <TaskCard key={task.id} task={task} />
                                ))}
                        </div>

                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="mt-3 flex items-center gap-2 text-muted-foreground hover:text-primary hover:bg-background/50 p-2 rounded-lg transition-all text-sm font-medium w-full"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add Task</span>
                        </button>
                    </div>
                ))}
            </div>

            <CreateTaskModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
        </div>
    );
};

export default Board;
