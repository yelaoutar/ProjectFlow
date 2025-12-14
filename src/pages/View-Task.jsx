import { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../store/authContext';
import getTasks from '../api/getTasks';
import updateTaskStatus from '../api/updateTaskStatus';
import Spinner from '../components/Spinner';

const getPriorityColor = (priority) => {
    if (!priority) return 'bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400';
    const p = priority.toLowerCase();
    if (p === 'high') return 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400';
    if (p === 'medium') return 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400';
    if (p === 'low') return 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400';
    return 'bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400';
};

const getTagColor = (index) => {
    const colors = [
        'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300',
        'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400',
        'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
        'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400',
    ];
    return colors[index % colors.length];
};

const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function ViewTask() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const { token } = useContext(AuthContext);
    const projects = useSelector((state) => state.projects.projects);

    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Get current user ID from token
    const currentUserId = useMemo(() => {
        if (!token) return null;
        try {
            const decoded = jwtDecode(token);
            return decoded.id || decoded.userId || decoded.sub;
        } catch {
            return null;
        }
    }, [token]);

    // Get project info
    const project = useMemo(() => {
        return projects.find(p => p.id === parseInt(projectId));
    }, [projects, projectId]);

    // Check if current user is the project leader
    const isProjectLeader = useMemo(() => {
        if (!project || !currentUserId) return false;
        return project.users?.id === currentUserId;
    }, [project, currentUserId]);

    // Get all members for avatar display
    const getMemberById = (userId) => {
        if (!project) return null;
        if (project.users?.id === userId) return project.users;
        const member = project.project_member?.find(m => m.user_id === userId);
        return member?.users || null;
    };

    // Fetch tasks on mount
    useEffect(() => {
        const fetchTasks = async () => {
            if (!projectId || !token) return;
            setIsLoading(true);
            try {
                const response = await getTasks(token, projectId);
                const tasksData = Array.isArray(response.data) ? response.data : response.data.tasks || [];
                setTasks(tasksData);
            } catch (error) {
                console.error('Error fetching tasks:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchTasks();
    }, [projectId, token]);

    // Transform tasks into kanban board structure
    const data = useMemo(() => {
        const taskMap = {};
        const todoIds = [];
        const inProgressIds = [];
        const doneIds = [];

        tasks.forEach(task => {
            const taskId = `task-${task.id}`;
            const assignedUser = getMemberById(task.assigned_to);

            // Parse tags - handle both array and string formats
            let tagsArray = [];
            if (Array.isArray(task.tags)) {
                tagsArray = task.tags;
            } else if (typeof task.tags === 'string' && task.tags) {
                tagsArray = task.tags.split(',').filter(t => t.trim());
            }

            taskMap[taskId] = {
                id: taskId,
                originalId: task.id,
                projectId: task.project_id,
                title: task.titre,
                description: task.description,
                priority: task.priority,
                tags: tagsArray,
                date: formatDate(task.deadline),
                rawDate: task.deadline,
                assignedUser: assignedUser,
                assignedTo: task.assigned_to,
                status: task.status
            };

            // Sort tasks into columns based on status
            const status = (task.status || 'TO-DO').toUpperCase();
            if (status === 'DONE' || status === 'COMPLETED') {
                doneIds.push(taskId);
            } else if (status === 'IN-PROGRESS' || status === 'IN PROGRESS') {
                inProgressIds.push(taskId);
            } else {
                todoIds.push(taskId);
            }
        });

        return {
            tasks: taskMap,
            columns: {
                'todo': { id: 'todo', title: 'To Do', taskIds: todoIds },
                'in-progress': { id: 'in-progress', title: 'In Progress', taskIds: inProgressIds },
                'done': { id: 'done', title: 'Done', taskIds: doneIds }
            },
            columnOrder: ['todo', 'in-progress', 'done']
        };
    }, [tasks, project]);

    // Map column id to status for API
    const columnToStatus = {
        'todo': 'TO-DO',
        'in-progress': 'IN-PROGRESS',
        'done': 'DONE'
    };

    const onDragEnd = async (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        // Get the task and update its status
        const task = data.tasks[draggableId];
        if (!task) return;

        const newStatus = columnToStatus[destination.droppableId];
        const oldStatus = task.status;

        // Optimistically update UI
        setTasks(prevTasks =>
            prevTasks.map(t =>
                t.id === task.originalId
                    ? { ...t, status: newStatus }
                    : t
            )
        );

        // Call API to update task status on backend
        try {
            await updateTaskStatus(token, task.originalId, newStatus);
        } catch (error) {
            console.error('Failed to update task status:', error);
            // Revert on error
            setTasks(prevTasks =>
                prevTasks.map(t =>
                    t.id === task.originalId
                        ? { ...t, status: oldStatus }
                        : t
                )
            );
        }
    };

    if (isLoading) {
        return (
            <main className="flex-1 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-center h-[60vh]">
                    <Spinner size="lg" text="Loading tasks..." />
                </div>
            </main>
        );
    }

    return (
        <main className="flex-1 w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
            <div className="w-full">
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-[96%] mx-auto">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-slate-900 dark:text-slate-50 text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em]">
                                {project?.name || 'Project Tasks'}
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Track, manage, and collaborate on project tasks.</p>
                        </div>
                        {isProjectLeader && (
                            <button onClick={() => navigate('/create-task')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90 gap-2">
                                <span className="material-symbols-outlined text-base">add</span>
                                <span className="truncate">Add Task</span>
                            </button>
                        )}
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
                                                    {tasks.map((task, index) => {
                                                        const isDragDisabled = task.assignedTo !== currentUserId;
                                                        return (
                                                            <Draggable key={task.id} draggableId={task.id} index={index} isDragDisabled={isDragDisabled}>
                                                                {(provided, snapshot) => (
                                                                    <div
                                                                        ref={provided.innerRef}
                                                                        {...provided.draggableProps}
                                                                        {...provided.dragHandleProps}
                                                                        style={{
                                                                            ...provided.draggableProps.style,
                                                                            opacity: snapshot.isDragging ? 0.8 : 1,
                                                                        }}
                                                                        title={isDragDisabled ? "You can only drag tasks assigned to you" : ""}
                                                                        className={`bg-white dark:bg-background-dark/50 rounded-lg p-4 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col gap-3 ${column.id === 'done' ? 'opacity-70' : ''}`}
                                                                    >
                                                                        {isDragDisabled && (
                                                                            <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-md -mt-1 -mx-1 mb-1">
                                                                                <span className="material-symbols-outlined text-sm">info</span>
                                                                                <span>You can only move your own tasks</span>
                                                                            </div>
                                                                        )}
                                                                        <div className="flex items-start justify-between">
                                                                            <h4 className={`text-slate-900 dark:text-slate-200 text-base font-semibold leading-normal ${column.id === 'done' ? 'line-through' : ''}`}>{task.title}</h4>
                                                                            {isProjectLeader && (
                                                                                <button
                                                                                    onClick={() => navigate('/create-task', { state: { task } })}
                                                                                    className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                                                                >
                                                                                    <span className="material-symbols-outlined text-xl">edit</span>
                                                                                </button>
                                                                            )}
                                                                        </div>
                                                                        <div className="flex items-center gap-2 flex-wrap">
                                                                            {task.priority && (
                                                                                <span className={`flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium capitalize ${getPriorityColor(task.priority)}`}>
                                                                                    {task.priority} Priority
                                                                                </span>
                                                                            )}
                                                                            {task.tags && task.tags.map((tag, i) => (
                                                                                <span key={i} className={`flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-medium ${getTagColor(i)}`}>
                                                                                    {tag}
                                                                                </span>
                                                                            ))}
                                                                        </div>
                                                                        <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                                                                            <div className="flex items-center -space-x-2">
                                                                                {task.assignedUser && (
                                                                                    <div
                                                                                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-6 ring-2 ring-white dark:ring-background-dark/50 flex items-center justify-center bg-slate-200 dark:bg-slate-700"
                                                                                        style={task.assignedUser.profile_img ? { backgroundImage: `url("${task.assignedUser.profile_img}")` } : {}}
                                                                                        title={task.assignedUser.full_name}
                                                                                    >
                                                                                        {!task.assignedUser.profile_img && (
                                                                                            <span className="material-symbols-outlined text-xs text-slate-500">person</span>
                                                                                        )}
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                            {task.date && (
                                                                                <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                                                                                    <span className="material-symbols-outlined text-base">calendar_today</span>
                                                                                    <span className="text-xs font-medium leading-normal">{task.date}</span>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </Draggable>
                                                        );
                                                    })}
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