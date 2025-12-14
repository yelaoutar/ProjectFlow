import { useState, useContext, useMemo, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from '../store/authContext';
import { taskActions } from '../store/tasks';
import saveTask from '../api/saveTask';
import modifyTask from '../api/modifyTask';
import SuccessDialogue from './ui/SuccessDialogue';

export default function CreateNewTask() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const { token } = useContext(AuthContext);

    const taskToEdit = location.state?.task;


    const currentUserId = useMemo(() => {
        if (!token) return null;
        try {
            const decoded = jwtDecode(token);
            return decoded.id || decoded.userId || decoded.sub;
        } catch {
            return null;
        }
    }, [token]);

    const activeProjectId = useSelector((state) => state.activeProject.activeProject);
    const projects = useSelector((state) => state.projects.projects);
    const project = projects.find(p => p.id === activeProjectId);


    const isProjectLeader = useMemo(() => {
        if (!project || !currentUserId) return false;
        return project.users?.id === currentUserId;
    }, [project, currentUserId]);


    const projectMembers = useMemo(() => {
        if (!project) return [];
        const members = [];

        if (project.users) {
            members.push({
                id: project.users.id,
                full_name: project.users.full_name,
                email: project.users.email,
                profile_img: project.users.profile_img
            });
        }

        if (project.project_member) {
            project.project_member.forEach(member => {
                if (member.users) {
                    members.push({
                        id: member.users.id,
                        full_name: member.users.full_name,
                        email: member.users.email,
                        profile_img: member.users.profile_img
                    });
                }
            });
        }

        return members;
    }, [project]);

    const [formData, setFormData] = useState({
        titre: '',
        description: '',
        assigned_to: '',
        priority: '',
        tags: '',
        deadline: ''
    });
    const [tagsList, setTagsList] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [deadlineError, setDeadlineError] = useState('');

    // Dropdown states
    const [isAssigneeOpen, setIsAssigneeOpen] = useState(false);
    const [isPriorityOpen, setIsPriorityOpen] = useState(false);
    const assigneeRef = useRef(null);
    const priorityRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (assigneeRef.current && !assigneeRef.current.contains(event.target)) {
                setIsAssigneeOpen(false);
            }
            if (priorityRef.current && !priorityRef.current.contains(event.target)) {
                setIsPriorityOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const selectAssignee = (memberId) => {
        setFormData(prev => ({ ...prev, assigned_to: memberId }));
        setIsAssigneeOpen(false);
    };

    const selectPriority = (priority) => {
        setFormData(prev => ({ ...prev, priority: priority }));
        setIsPriorityOpen(false);
    };


    const projectDateConstraints = useMemo(() => {
        if (!project) return { minDate: '', maxDate: '' };
        const startDate = project.created_at ? new Date(project.created_at) : null;
        const endDate = project.due_date ? new Date(project.due_date) : null;
        return {
            minDate: startDate ? startDate.toISOString().split('T')[0] : '',
            maxDate: endDate ? endDate.toISOString().split('T')[0] : ''
        };
    }, [project]);

    const handleChange = (e) => {
        const { name, value } = e.target;


        if (name === 'deadline' && value) {
            const selectedDate = new Date(value);
            const minDate = projectDateConstraints.minDate ? new Date(projectDateConstraints.minDate) : null;
            const maxDate = projectDateConstraints.maxDate ? new Date(projectDateConstraints.maxDate) : null;

            if (minDate && selectedDate < minDate) {
                setDeadlineError(`Deadline cannot be before project start date (${projectDateConstraints.minDate})`);
            } else if (maxDate && selectedDate > maxDate) {
                setDeadlineError(`Deadline cannot be after project end date (${projectDateConstraints.maxDate})`);
            } else {
                setDeadlineError('');
            }
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddTag = (e) => {
        if (e.key === 'Enter' && formData.tags.trim()) {
            e.preventDefault();
            if (!tagsList.includes(formData.tags.trim())) {
                setTagsList([...tagsList, formData.tags.trim()]);
            }
            setFormData(prev => ({ ...prev, tags: '' }));
        }
    };

    const handleRemoveTag = (tagToRemove) => {
        setTagsList(tagsList.filter(tag => tag !== tagToRemove));
    };

    // Check for edit mode


    // Pre-fill form if editing
    useEffect(() => {
        if (taskToEdit) {
            setFormData({
                titre: taskToEdit.title || '',
                description: taskToEdit.description || '',
                assigned_to: taskToEdit.assignedTo || '',
                priority: taskToEdit.priority || '',
                tags: '',
                deadline: taskToEdit.rawDate ? new Date(taskToEdit.rawDate).toISOString().split('T')[0] : ''
            });
            if (taskToEdit.tags && Array.isArray(taskToEdit.tags)) {
                setTagsList(taskToEdit.tags);
            }
        }
    }, [taskToEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Allow if editing (we have task project id) OR if we have active project
        if (!activeProjectId && !taskToEdit) {
            alert('Please select a project first');
            return;
        }

        setIsSaving(true);
        try {
            const taskData = {
                titre: formData.titre,
                description: formData.description,
                assigned_to: parseInt(formData.assigned_to),
                priority: formData.priority,
                tags: tagsList,
                deadline: formData.deadline
            };

            if (taskToEdit) {
                // Use the project ID from the task itself, or fall back to active/current project
                const targetProjectId = taskToEdit.projectId || activeProjectId || project?.id;

                // Construct plain object payload for JSON
                const payload = {
                    titre: taskData.titre,
                    description: taskData.description,
                    assigned_to: taskData.assigned_to,
                    priority: taskData.priority,
                    tags: taskData.tags,
                    deadline: new Date(taskData.deadline).toISOString(), // Prisma requires full ISO DateTime
                    project_id: targetProjectId
                };

                console.log("Sending modify request for task (JSON):", taskToEdit.originalId, payload);
                const response = await modifyTask(token, taskToEdit.originalId, payload);
                console.log("Modify response:", response);
                dispatch(taskActions.updateTask(response.data));
                setShowSuccess(true);
            } else {
                // Create mode uses JSON
                const response = await saveTask(token, { ...taskData, project_id: activeProjectId });
                dispatch(taskActions.addTask(response.data));
                setShowSuccess(true);
            }
        } catch (error) {
            console.error('Error saving task:', error);
            alert('Failed to save task. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const selectedMember = projectMembers.find(m => m.id === parseInt(formData.assigned_to));

    if (project && !isProjectLeader) {
        return (
            <main className="flex-1 w-full py-12 sm:py-16">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="flex flex-col items-center justify-center gap-6 text-center py-16">
                        <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                            <span className="material-symbols-outlined text-4xl text-amber-600 dark:text-amber-400">lock</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h1 className="text-slate-900 dark:text-slate-50 text-2xl font-bold">Access Restricted</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-base max-w-md">
                                Only the project leader can create tasks for this project. Please contact <span className="font-semibold text-slate-700 dark:text-slate-300">{project.users?.full_name}</span> to add new tasks.
                            </p>
                        </div>
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
                        >
                            <span className="material-symbols-outlined text-xl">arrow_back</span>
                            Go Back
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <>
            <SuccessDialogue
                isOpen={showSuccess}
                title={taskToEdit ? "Task Updated!" : "Task Created!"}
                message={taskToEdit ? "Your task has been successfully updated." : "Your task has been successfully added to the project."}
                icon="task_alt"
                primaryButtonText={taskToEdit ? "Go Back to Dashboard" : "View Tasks"}
                secondaryButtonText={taskToEdit ? null : "Create Another"}
                onPrimaryClick={() => navigate(`/view-task/${activeProjectId}`)}
                onSecondaryClick={() => {
                    setShowSuccess(false);
                    setFormData({ titre: '', description: '', assigned_to: '', priority: '', tags: '', deadline: '' });
                    setTagsList([]);
                }}
            />
            <main className="flex-1 w-full py-12 sm:py-16">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="flex flex-col gap-10">
                        <div className="flex flex-col gap-2 text-center">
                            <h1 className="text-slate-900 dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">
                                {taskToEdit ? 'Modify Task' : 'Create New Task'}
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">
                                {project ? `Adding task to: ${project.name}` : 'Fill out the details below to add a new task to the project.'}
                            </p>
                        </div>
                        <div className="bg-white dark:bg-background-dark/50 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="titre">Task Title</label>
                                    <input
                                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal"
                                        id="titre"
                                        name="titre"
                                        value={formData.titre}
                                        onChange={handleChange}
                                        placeholder="e.g., Design the new landing page"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="description">Description</label>
                                    <textarea
                                        className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary min-h-32 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal"
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Add a detailed description of the task..."
                                    ></textarea>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2" ref={assigneeRef}>
                                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal">Assign To</label>
                                        <div className="relative">
                                            <button
                                                type="button"
                                                onClick={() => setIsAssigneeOpen(!isAssigneeOpen)}
                                                className={`w-full h-12 px-4 flex items-center justify-between rounded-lg border bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200 text-base font-normal transition-all ${isAssigneeOpen ? 'border-primary ring-2 ring-primary/20' : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'}`}
                                            >
                                                {selectedMember ? (
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 bg-cover bg-center flex items-center justify-center flex-shrink-0"
                                                            style={selectedMember.profile_img ? { backgroundImage: `url("${selectedMember.profile_img}")` } : {}}
                                                        >
                                                            {!selectedMember.profile_img && <span className="material-symbols-outlined text-sm text-gray-500">person</span>}
                                                        </div>
                                                        <span className="truncate">{selectedMember.full_name}</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-500 dark:text-slate-400">Select a team member</span>
                                                )}
                                                <span className={`material-symbols-outlined text-slate-400 transition-transform duration-200 ${isAssigneeOpen ? 'rotate-180' : ''}`}>expand_more</span>
                                            </button>

                                            {isAssigneeOpen && (
                                                <div className="absolute z-10 top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden max-h-60 overflow-y-auto">
                                                    <div className="p-1">
                                                        {projectMembers.map(member => (
                                                            <button
                                                                key={member.id}
                                                                type="button"
                                                                onClick={() => selectAssignee(member.id)}
                                                                className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${parseInt(formData.assigned_to) === member.id ? 'bg-primary/10 text-primary' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200'}`}
                                                            >
                                                                <div
                                                                    className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 bg-cover bg-center flex items-center justify-center flex-shrink-0"
                                                                    style={member.profile_img ? { backgroundImage: `url("${member.profile_img}")` } : {}}
                                                                >
                                                                    {!member.profile_img && <span className="material-symbols-outlined text-sm text-gray-500">person</span>}
                                                                </div>
                                                                <div className="flex flex-col items-start text-left overflow-hidden">
                                                                    <span className="text-sm font-medium truncate w-full">{member.full_name}</span>
                                                                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate w-full">{member.email}</span>
                                                                </div>
                                                                {parseInt(formData.assigned_to) === member.id && (
                                                                    <span className="material-symbols-outlined text-primary ml-auto">check</span>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="deadline">Deadline</label>
                                        <div className="relative">
                                            <input
                                                className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal ${deadlineError ? 'border-red-500 dark:border-red-500' : 'border-slate-300 dark:border-slate-700'}`}
                                                id="deadline"
                                                name="deadline"
                                                type="date"
                                                value={formData.deadline}
                                                onChange={handleChange}
                                                min={projectDateConstraints.minDate}
                                                max={projectDateConstraints.maxDate}
                                                required
                                            />
                                        </div>
                                        {deadlineError && (
                                            <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">error</span>
                                                {deadlineError}
                                            </p>
                                        )}
                                        {project && (
                                            <p className="text-slate-500 dark:text-slate-400 text-xs">
                                                Project dates: {projectDateConstraints.minDate} to {projectDateConstraints.maxDate}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2" ref={priorityRef}>
                                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal">Priority</label>
                                        <div className="relative">
                                            <button
                                                type="button"
                                                onClick={() => setIsPriorityOpen(!isPriorityOpen)}
                                                className={`w-full h-12 px-4 flex items-center justify-between rounded-lg border bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-200 text-base font-normal transition-all ${isPriorityOpen ? 'border-primary ring-2 ring-primary/20' : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'}`}
                                            >
                                                {formData.priority ? (
                                                    <div className="flex items-center gap-2">
                                                        <span className={`w-2.5 h-2.5 rounded-full ${formData.priority === 'high' ? 'bg-red-500' :
                                                            formData.priority === 'medium' ? 'bg-amber-500' :
                                                                'bg-green-500'
                                                            }`}></span>
                                                        <span className="capitalize">{formData.priority} Priority</span>
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-500 dark:text-slate-400">Select priority</span>
                                                )}
                                                <span className={`material-symbols-outlined text-slate-400 transition-transform duration-200 ${isPriorityOpen ? 'rotate-180' : ''}`}>expand_more</span>
                                            </button>

                                            {isPriorityOpen && (
                                                <div className="absolute z-10 top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden p-1">
                                                    {['high', 'medium', 'low'].map(p => (
                                                        <button
                                                            key={p}
                                                            type="button"
                                                            onClick={() => selectPriority(p)}
                                                            className={`w-full flex items-center gap-3 p-2.5 rounded-lg transition-colors ${formData.priority === p ? 'bg-primary/10 text-primary' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200'}`}
                                                        >
                                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${p === 'high' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                                                                p === 'medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                                                                    'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                                                                }`}>
                                                                <span className="material-symbols-outlined text-lg">
                                                                    {p === 'high' ? 'priority_high' : p === 'medium' ? 'remove' : 'arrow_downward'}
                                                                </span>
                                                            </div>
                                                            <span className="text-sm font-medium capitalize">{p} Priority</span>
                                                            {formData.priority === p && (
                                                                <span className="material-symbols-outlined text-primary ml-auto">check</span>
                                                            )}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="tags">Tags</label>
                                        <input
                                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal"
                                            id="tags"
                                            name="tags"
                                            value={formData.tags}
                                            onChange={handleChange}
                                            onKeyDown={handleAddTag}
                                            placeholder="Type a tag and press Enter"
                                        />
                                    </div>
                                </div>
                                {tagsList.length > 0 && (
                                    <div className="flex flex-wrap items-start gap-3 pt-2">
                                        {tagsList.map((tag, index) => (
                                            <span key={index} className="flex items-center gap-2 py-1.5 px-3 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-300">
                                                {tag}
                                                <button className="cursor-pointer" type="button" onClick={() => handleRemoveTag(tag)}>
                                                    <span className="material-symbols-outlined text-base">close</span>
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                                <div className="flex items-center justify-end gap-4 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                                    <button
                                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-transparent text-slate-600 dark:text-slate-300 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-slate-100 dark:hover:bg-slate-800"
                                        type="button"
                                        onClick={handleCancel}
                                    >
                                        <span className="truncate">Cancel</span>
                                    </button>
                                    <button
                                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                                        type="submit"
                                        disabled={isSaving || !activeProjectId || !!deadlineError}
                                    >
                                        <span className="truncate">{isSaving ? 'Saving...' : 'Save Task'}</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
