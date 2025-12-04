import React from 'react';
import { MoreHorizontal, MessageSquare, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';

const TaskCard = ({ task }) => {
    const priorityColors = {
        high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
        low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    };

    return (
        <div className="p-4 bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-medium text-muted-foreground">{task.id}</span>
                <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            <h3 className="font-medium mb-3 text-sm leading-snug">{task.title}</h3>

            <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-3">
                    <div className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wider", priorityColors[task.priority])}>
                        {task.priority}
                    </div>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                    {task.comments > 0 && (
                        <div className="flex items-center gap-1 text-xs">
                            <MessageSquare className="w-3 h-3" />
                            <span>{task.comments}</span>
                        </div>
                    )}
                    {task.attachments > 0 && (
                        <div className="flex items-center gap-1 text-xs">
                            <Paperclip className="w-3 h-3" />
                            <span>{task.attachments}</span>
                        </div>
                    )}
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-medium text-primary">
                        {task.assignee}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
