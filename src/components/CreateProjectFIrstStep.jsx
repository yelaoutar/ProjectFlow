import { useDispatch, useSelector } from "react-redux";
import { setProject } from "../store/project";
import { projectEditModeActions } from "../store/projectEditMode";
import { setProjects } from "../store/projects";
import { useState, useRef, useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../store/authContext";
import saveProject from "../api/SaveProject";
import modifyProject from "../api/modifyProject";

export default function CreateProjectFIrstStep({ setActiveStep }) {
    const dispatch = useDispatch();
    const fileInputRef = useRef(null);
    const { token } = useContext(AuthContext);
    const { projectId } = useParams();
    const { projects, isLoading } = useSelector(state => state.projects);

    // Get edit mode state from Redux
    const editMode = useSelector((state) => state.projectEditMode.mode);
    const projectToEdit = useSelector((state) => state.projectEditMode.projectToEdit);
    const originalData = useSelector((state) => state.projectEditMode.originalData);
    const isEditMode = editMode === 'edit';

    const [projectData, setProjectData] = useState({
        name: "",
        image_url: "",
        due_date: "",
        tag: ""
    });

    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Handle initial state and refresh based on URL
    useEffect(() => {
        if (!isLoading) {
            if (projectId && (!projectToEdit || String(projectToEdit.id) !== String(projectId))) {
                const found = projects.find(p => String(p.id) === String(projectId));
                if (found) {
                    dispatch(projectEditModeActions.setEditMode(found));
                }
            } else if (!projectId && isEditMode) {
                dispatch(projectEditModeActions.resetEditMode());
            }
        }
    }, [projectId, projectToEdit, projects, isLoading, dispatch, isEditMode]);

    // Pre-fill form when in edit mode
    useEffect(() => {
        if (isEditMode && projectToEdit) {
            const formattedDate = projectToEdit.due_date
                ? new Date(projectToEdit.due_date).toISOString().split('T')[0]
                : "";
            setProjectData({
                name: projectToEdit.name || "",
                image_url: projectToEdit.image_url || "",
                due_date: formattedDate,
                tag: projectToEdit.tag || ""
            });
            if (projectToEdit.image_url) {
                setImagePreview(projectToEdit.image_url);
            }
        }
    }, [isEditMode, projectToEdit]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProjectData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageFile = (file) => {
        if (file && file.type.startsWith('image/')) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        handleImageFile(file);
    };

    const handleFileInputChange = (e) => {
        const file = e.target.files?.[0];
        handleImageFile(file);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleRemoveImage = () => {
        setImageFile(null);
        setImagePreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            if (isEditMode && projectToEdit) {
                // Edit mode - send all fields via FormData to ensure backend validation passes
                const formData = new FormData();

                formData.append('name', projectData.name);
                formData.append('due_date', projectData.due_date);
                formData.append('tag', projectData.tag);

                // Add image logic - only if a new file is selected
                if (imageFile) {
                    formData.append('image_url', imageFile);
                }

                await modifyProject(token, projectToEdit.id, formData);

                // Update Redux with the project data for step 2
                dispatch(setProject.setProject({
                    id: projectToEdit.id,
                    ...projectData,
                    image_url: projectToEdit.image_url
                }));

                // Trigger projects refresh
                dispatch(setProjects.triggerRefresh());

                setActiveStep(2);
            } else {
                // Create mode
                const formData = new FormData();
                formData.append('name', projectData.name);
                formData.append('due_date', projectData.due_date);
                formData.append('tag', projectData.tag);

                if (imageFile) {
                    formData.append('image_url', imageFile);
                }

                const response = await saveProject(token, formData);

                dispatch(setProject.setProject({
                    id: response.data.projectId,
                    ...projectData,
                    image_url: response.data?.image_url || imagePreview || ""
                }));

                setActiveStep(2);
            }
        } catch (error) {
            console.error('Error saving project:', error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg shadow-gray-200/50 dark:shadow-black/20">
            <div className="p-6 sm:p-8">
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                        {isEditMode ? 'Modify Project' : 'Create a New Project'}
                    </h1>
                    <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                        {isEditMode ? 'Update your project details' : 'Fill in the details to get started'}
                    </p>
                </div>
                <div className="space-y-8">
                    <div>
                        <label className="flex flex-col">
                            <p className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Project Name</p>
                            <input
                                name="name"
                                value={projectData.name}
                                onChange={handleChange}
                                className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2.5 text-base font-normal leading-normal text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20"
                                placeholder="e.g., Final Year Thesis Presentation"
                            />
                        </label>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="flex flex-col">
                                <p className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Due Date</p>
                                <input
                                    type="date"
                                    name="due_date"
                                    value={projectData.due_date}
                                    onChange={handleChange}
                                    className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2.5 text-base font-normal leading-normal text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20"
                                />
                            </label>
                        </div>
                        <div>
                            <label className="flex flex-col">
                                <p className="pb-2 text-base font-medium text-slate-800 dark:text-slate-200">Tag</p>
                                <input
                                    type="text"
                                    name="tag"
                                    value={projectData.tag}
                                    onChange={handleChange}
                                    className="form-input flex h-12 w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent px-4 py-2.5 text-base font-normal leading-normal text-slate-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-primary focus:outline-0 focus:ring-2 focus:ring-primary/20"
                                    placeholder="e.g., Research, Design, Development"
                                />
                            </label>
                        </div>
                    </div>
                    <div>
                        <div
                            className={`flex flex-col items-center gap-6 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${isDragging
                                ? 'border-primary bg-primary/5'
                                : 'border-slate-300 dark:border-slate-700'
                                }`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            {imagePreview ? (
                                <div className="flex flex-col items-center gap-4">
                                    <img
                                        src={imagePreview}
                                        alt="Project preview"
                                        className="max-w-[200px] max-h-[150px] rounded-lg object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="flex items-center gap-2 text-red-500 hover:text-red-600 text-sm font-medium"
                                    >
                                        <span className="material-symbols-outlined text-lg">delete</span>
                                        Remove Image
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="material-symbols-outlined text-4xl text-gray-400 dark:text-gray-500">cloud_upload</span>
                                        <p className="text-lg font-bold leading-tight tracking-[-0.015em] text-slate-800 dark:text-slate-200">Project Image (Optional)</p>
                                        <p className="text-sm font-normal text-gray-500 dark:text-gray-400">Drag & drop an image here, or click to browse</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleUploadClick}
                                        className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        <span className="truncate">Upload Image</span>
                                    </button>
                                </>
                            )}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileInputChange}
                                accept="image/*"
                                className="hidden"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 px-6 sm:px-8 py-4">
                <div className="flex flex-1 flex-wrap justify-end gap-3">
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-transparent text-slate-800 dark:text-slate-200 text-base font-bold leading-normal tracking-[0.015em] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        <span className="truncate">Cancel</span>
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <span className="truncate">
                            {isSaving ? 'Saving...' : (isEditMode ? 'Update & Next' : 'Save & Next')}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}