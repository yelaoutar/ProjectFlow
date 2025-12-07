import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const initialData = {
    tasks: {
        'task-1': {
            id: 'task-1',
            title: 'Create wireframes for the new homepage',
            priority: 'High Priority',
            tags: ['Design'],
            date: 'Dec 15',
            avatars: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDpRB1bj8KxwGBTolJvH6untJA7PCSQU45xTJopF8EiPt5XK-ZS0gR4mX3Akh6WUKAYdRGv4tsG1zLOjKuxTXe_tRig17Q-mY9t4G23vNyTvyIxeiWeL0iseWAr0FpfuL0CnjxNzAFLZkP-6LxNozlmGFNY1-d64MazAMXTdNEYrBoJfwYcQEg2DKaOKyUpD-_CJ1MhWJ51HKmX1SUttoqdyaHtidY0t8o_rMGWryR5PmnREpQXvavXpFbrnJ7y3w2ZXnPMFboOIJ8',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuBrErBgVZZhO1GJ_Yq3_YKeEN-8q9r5F6nO5SVmhItm_hQtc8HHSYAmcMjxMFHGcEuEas4K8S5y27rgux0DCE2Xmrqt6UwOapfgL2PQG1hdf1wNh_rjGzCFxqUi57-J690bsqgqQWNgtnOazgivZ9jW3REkZThA-WkRP-nOTn_-hvYjblsNOeVnL_Ok9oj1DxeAkS10mogAi9G-06Obi5P-UBHAhtPbnAa3jSJSKQFBQvR36FSOnkOCBX_zFneBTQ8rxrOeALGOSgI'
            ]
        },
        'task-2': {
            id: 'task-2',
            title: 'Develop user authentication flow',
            priority: 'Medium Priority',
            tags: ['Development'],
            date: 'Dec 20',
            avatars: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuBVLYppM-r3enzteZDgwRI82e6-1qHkSV_hOkOOKD89V19gB6GIxtjFJO7tiOY1AKzSHTF7gRjxeD4Cok6XdMi3hF-odjmyU4upK3RTWHMlQy-GPmT1562YWtNCAGc8YansDsgIQmufMeL_5KurM_DweCf7cBLrqr79IM_TYvwVbXXrwgCFtiU2Hqw-0-3D7Y1acBRCgphzEUvVPkixNvvgkbEoOVuJqIIX6AFKudrntrXlvYdiRALq1G0J7Jt6pXrfHQxfZuWAEHc'
            ]
        },
        'task-3': {
            id: 'task-3',
            title: 'Setup project repository on GitHub',
            priority: 'Low Priority',
            tags: [],
            date: 'Dec 12',
            avatars: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuADhCRQX4dkOkVkOKohejyNKhFO-sFUHHS1rSr62ZYrGrYhmWTlbyIYQCdyxfrXJeOAlLKd8Rt8okbNVPbegQqQd13jjDtG4VONK5jmgHTFUtgm0RF5eiCK58TxDpKEO-I_-Afe-p05ESP3Ues0Q6w3jgznS6n-3LJ1xLztVBoTzLVlt7zbWaOQTE46plIobi6qiLpATTEzVcmebalo78dnfYv-R8JzLwQSLR2syaV57uX6W1adDN7mzgAhzrd8couecCZzC0325xQ'
            ]
        },
        'task-4': {
            id: 'task-4',
            title: 'Define project scope and goals',
            priority: 'High Priority',
            tags: [],
            date: 'Dec 1',
            avatars: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDpRB1bj8KxwGBTolJvH6untJA7PCSQU45xTJopF8EiPt5XK-ZS0gR4mX3Akh6WUKAYdRGv4tsG1zLOjKuxTXe_tRig17Q-mY9t4G23vNyTvyIxeiWeL0iseWAr0FpfuL0CnjxNzAFLZkP-6LxNozlmGFNY1-d64MazAMXTdNEYrBoJfwYcQEg2DKaOKyUpD-_CJ1MhWJ51HKmX1SUttoqdyaHtidY0t8o_rMGWryR5PmnREpQXvavXpFbrnJ7y3w2ZXnPMFboOIJ8'
            ]
        }
    },
    columns: {
        'todo': {
            id: 'todo',
            title: 'To Do',
            taskIds: ['task-1', 'task-2']
        },
        'in-progress': {
            id: 'in-progress',
            title: 'In Progress',
            taskIds: ['task-3']
        },
        'done': {
            id: 'done',
            title: 'Done',
            taskIds: ['task-4']
        }
    },
    columnOrder: ['todo', 'in-progress', 'done']
};

const getPriorityColor = (priority) => {
    if (priority.includes('High')) return 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400';
    if (priority.includes('Medium')) return 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400';
    if (priority.includes('Low')) return 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400';
    return 'bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400';
};

const getTagColor = (tag) => {
    if (tag === 'Design') return 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300';
    if (tag === 'Development') return 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400';
    return 'bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400';
};

export default function ViewTask() {
    const navigate = useNavigate();
    const [data, setData] = useState(initialData);

    const onDragEnd = (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const start = data.columns[source.droppableId];
        const finish = data.columns[destination.droppableId];

        if (start === finish) {
            const newTaskIds = Array.from(start.taskIds);
            newTaskIds.splice(source.index, 1);
            newTaskIds.splice(destination.index, 0, draggableId);

            const newColumn = {
                ...start,
                taskIds: newTaskIds,
            };

            const newState = {
                ...data,
                columns: {
                    ...data.columns,
                    [newColumn.id]: newColumn,
                },
            };

            setData(newState);
            return;
        }

        // Moving from one list to another
        const startTaskIds = Array.from(start.taskIds);
        startTaskIds.splice(source.index, 1);
        const newStart = {
            ...start,
            taskIds: startTaskIds,
        };

        const finishTaskIds = Array.from(finish.taskIds);
        finishTaskIds.splice(destination.index, 0, draggableId);
        const newFinish = {
            ...finish,
            taskIds: finishTaskIds,
        };

        const newState = {
            ...data,
            columns: {
                ...data.columns,
                [newStart.id]: newStart,
                [newFinish.id]: newFinish,
            },
        };

        setData(newState);
    };

    return (
        <main className="flex-1 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
            <div className="w-full">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-[96%] mx-auto">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-slate-900 dark:text-slate-50 text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">Website Redesign Project</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Track, manage, and collaborate on project tasks.</p>
                        </div>
                        <button onClick={() => navigate('/create-task')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90 gap-2">
                            <span className="material-symbols-outlined text-base">add</span>
                            <span className="truncate" >Add Task</span>
                        </button>
                    </div>

                    <DragDropContext onDragEnd={onDragEnd}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-[96%] mx-auto">
                            {data.columnOrder.map((columnId) => {
                                const column = data.columns[columnId];
                                const tasks = column.taskIds.map((taskId) => data.tasks[taskId]);

                                return (
                                    <div key={column.id} className="flex flex-col gap-6 bg-slate-100 dark:bg-slate-800/50 p-4 rounded-xl">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-slate-900 dark:text-slate-50 text-lg font-bold leading-tight tracking-[-0.015em]">{column.title}</h3>
                                            <span className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-normal">{tasks.length}</span>
                                        </div>
                                        <Droppable droppableId={column.id}>
                                            {(provided) => (
                                                <div
                                                    {...provided.droppableProps}
                                                    ref={provided.innerRef}
                                                    className="flex flex-col gap-4 min-h-[100px]"
                                                >
                                                    {tasks.map((task, index) => (
                                                        <Draggable key={task.id} draggableId={task.id} index={index}>
                                                            {(provided, snapshot) => (
                                                                <div
                                                                    ref={provided.innerRef}
                                                                    {...provided.draggableProps}
                                                                    {...provided.dragHandleProps}
                                                                    style={{
                                                                        ...provided.draggableProps.style,
                                                                        opacity: snapshot.isDragging ? 0.8 : 1,
                                                                    }}
                                                                    className={`bg-white dark:bg-background-dark/50 rounded-lg p-4 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col gap-3 ${column.id === 'done' ? 'opacity-70' : ''}`}
                                                                >
                                                                    <div className="flex items-start justify-between">
                                                                        <h4 className={`text-slate-900 dark:text-slate-200 text-base font-semibold leading-normal ${column.id === 'done' ? 'line-through' : ''}`}>{task.title}</h4>
                                                                        <button className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                                                                            <span className="material-symbols-outlined text-xl">more_vert</span>
                                                                        </button>
                                                                    </div>
                                                                    <div className="flex items-center gap-2 flex-wrap">
                                                                        {task.priority && (
                                                                            <span className={`flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                                                                                {task.priority}
                                                                            </span>
                                                                        )}
                                                                        {task.tags.map((tag, i) => (
                                                                            <span key={i} className={`flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium ${getTagColor(tag)}`}>
                                                                                {tag}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                                                                        <div className="flex items-center -space-x-2">
                                                                            {task.avatars.map((avatar, i) => (
                                                                                <div key={i} className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6 ring-2 ring-white dark:ring-background-dark/50" style={{ backgroundImage: `url("${avatar}")` }}></div>
                                                                            ))}
                                                                        </div>
                                                                        <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                                                                            <span className="material-symbols-outlined text-base">calendar_today</span>
                                                                            <span className="text-xs font-medium leading-normal">{task.date}</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </Draggable>
                                                    ))}
                                                    {provided.placeholder}
                                                </div>
                                            )}
                                        </Droppable>
                                    </div>
                                );
                            })}
                        </div>
                    </DragDropContext>
                </div>
            </div>
        </main>
    );
}