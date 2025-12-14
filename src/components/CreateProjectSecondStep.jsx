import { useState, useContext, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../store/authContext";
import sendAnvitation from "../api/sendAnvitation";
import { setProjects } from "../store/projects";
import { projectEditModeActions } from "../store/projectEditMode";
import SuccessDialogue from "./ui/SuccessDialogue";
import getUsersData from "../api/getUsersData";


export default function CreateProjectSecondStep() {
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const projectId = useSelector((state) => state.project.project.id);
    const currentUserId = useSelector((state) => state.profile.profile.id);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { token } = useContext(AuthContext);
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [existingMembers, setExistingMembers] = useState([]);
    const [users, setUsers] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef(null);

    // Get edit mode state from Redux
    const editMode = useSelector((state) => state.projectEditMode.mode);
    const projectToEdit = useSelector((state) => state.projectEditMode.projectToEdit);
    const isEditMode = editMode === 'edit';

    // Set existing members in edit mode
    useEffect(() => {
        if (isEditMode && projectToEdit?.project_member) {
            const members = projectToEdit.project_member.map(pm => ({
                id: pm.user_id,
                full_name: pm.users?.full_name || 'Unknown',
                email: pm.users?.email || '',
                profile_img: pm.users?.profile_img || null,
                isExisting: true
            }));
            setExistingMembers(members);
        }
    }, [isEditMode, projectToEdit]);

    // Fetch users on mount
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await getUsersData(token);
                console.log('Users API response:', response.data);
                // Handle different response structures
                const usersData = Array.isArray(response.data)
                    ? response.data
                    : response.data?.users || response.data?.data || [];
                // Filter out current user
                const filteredUsers = usersData.filter(user => user.id !== currentUserId);
                setUsers(filteredUsers);
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };
        fetchUsers();
    }, [token, currentUserId]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Filter out already selected and existing members
    const filteredUsers = users.filter(user =>
        !selectedMembers.find(m => m.email === user.email) &&
        !existingMembers.find(m => m.email === user.email) &&
        (user.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email?.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleSelectUser = (user) => {
        if (!selectedMembers.find(m => m.email === user.email)) {
            setSelectedMembers([...selectedMembers, user]);
        }
        setSearchQuery('');
        setIsDropdownOpen(false);
    };

    const handleRemoveMember = (emailToRemove) => {
        setSelectedMembers(selectedMembers.filter(m => m.email !== emailToRemove));
    };

    const handleInvite = async () => {
        const currentProjectId = isEditMode ? projectToEdit?.id : projectId;
        console.log('Project ID:', currentProjectId);
        setIsSaving(true);
        try {
            const emails = selectedMembers.map(m => m.email);
            if (emails.length > 0 && currentProjectId) {
                const response = await sendAnvitation(token, currentProjectId, emails);
                console.log('Invitation sent:', response);
            }
            dispatch(setProjects.triggerRefresh());
            // Reset edit mode when done
            dispatch(projectEditModeActions.resetEditMode());
            setShowSuccess(true);
        } catch (error) {
            console.error('Error sending invitation:', error);
        } finally {
            setIsSaving(false);
        }
    };

    const handleGoToDashboard = () => {
        setShowSuccess(false);
        dispatch(projectEditModeActions.resetEditMode());
        navigate('/');
    };

    const handleCreateAnother = () => {
        setShowSuccess(false);
        dispatch(projectEditModeActions.resetEditMode());
        navigate('/create-project');
        window.location.reload();
    };

    return (
        <>
            <SuccessDialogue
                isOpen={showSuccess}
                title="Success!"
                message={isEditMode ? "Project updated and invitations sent!" : "Project created and invitations sent!"}
                icon="check_circle"
                primaryButtonText="Go to Dashboard"
                secondaryButtonText="Create Another Project"
                onPrimaryClick={handleGoToDashboard}
                onSecondaryClick={handleCreateAnother}
            />
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-lg shadow-gray-200/50 dark:shadow-black/20">
                <div className="p-6 sm:p-8 lg:p-10">
                    <div className="flex min-w-72 flex-col gap-2 mb-8">
                        <h1 className="text-gray-900 dark:text-white text-3xl font-black leading-tight tracking-tight">
                            {isEditMode ? 'Manage Team Members' : 'Invite your team'}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">
                            {isEditMode
                                ? 'View current members and invite new team members to your project.'
                                : 'Select team members from registered users to invite them to your project.'}
                        </p>
                    </div>

                    {/* Existing Members Section - only in edit mode */}
                    {isEditMode && existingMembers.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight mb-4">
                                Current Members ({existingMembers.length})
                            </h3>
                            <ul className="space-y-3">
                                {existingMembers.map((member) => (
                                    <li key={member.id} className="flex items-center justify-between rounded-lg border border-green-200 dark:border-green-800/50 bg-green-50/50 dark:bg-green-900/20 p-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center bg-cover bg-center flex-shrink-0"
                                                style={member.profile_img ? { backgroundImage: `url("${member.profile_img}")` } : {}}
                                            >
                                                {!member.profile_img && (
                                                    <span className="material-symbols-outlined text-gray-400 text-xl">person</span>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-gray-900 dark:text-white font-medium">{member.full_name}</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{member.email}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/50 px-2 py-1 rounded-full">
                                            Member
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* User Select Dropdown */}
                    <div className="mb-8" ref={dropdownRef}>
                        <p className="text-gray-900 dark:text-white text-sm font-medium leading-normal pb-2">Select Team Members</p>
                        <div className="relative">
                            <div
                                className="flex items-center w-full min-h-[48px] rounded-lg border border-gray-300 dark:border-gray-700 bg-background-light dark:bg-background-dark px-4 cursor-pointer hover:border-primary dark:hover:border-primary transition-colors"
                            >
                                <span className="material-symbols-outlined text-gray-400 mr-3">person_add</span>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setIsDropdownOpen(e.target.value.length > 0);
                                    }}
                                    placeholder="Search by name or email..."
                                    className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-gray-900 dark:text-white placeholder:text-gray-400"
                                />
                                {searchQuery && <span className="material-symbols-outlined text-gray-400">{isDropdownOpen ? 'expand_less' : 'expand_more'}</span>}
                            </div>

                            {/* Dropdown List - only show when user is typing */}
                            {isDropdownOpen && searchQuery.length > 0 && (
                                <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                                    {filteredUsers.length === 0 ? (
                                        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                                            {users.length === 0 ? 'Loading users...' : 'No users found'}
                                        </div>
                                    ) : (
                                        filteredUsers.map(user => (
                                            <div
                                                key={user.id}
                                                onClick={() => handleSelectUser(user)}
                                                className="flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center bg-cover bg-center flex-shrink-0"
                                                    style={user.profile_img ? { backgroundImage: `url("${user.profile_img}")` } : {}}
                                                >
                                                    {!user.profile_img && (
                                                        <span className="material-symbols-outlined text-gray-400 text-xl">person</span>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-gray-900 dark:text-white font-medium truncate">{user.full_name}</p>
                                                    <p className="text-gray-500 dark:text-gray-400 text-sm truncate">{user.email}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Selected Members List */}
                    {selectedMembers.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Selected Members ({selectedMembers.length})</h3>
                            <ul className="space-y-3">
                                {selectedMembers.map((member) => (
                                    <li key={member.id} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 bg-background-light/50 dark:bg-background-dark/50 p-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center bg-cover bg-center flex-shrink-0"
                                                style={member.profile_img ? { backgroundImage: `url("${member.profile_img}")` } : {}}
                                            >
                                                {!member.profile_img && (
                                                    <span className="material-symbols-outlined text-gray-400 text-xl">person</span>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-gray-900 dark:text-white font-medium">{member.full_name}</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">{member.email}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleRemoveMember(member.email)}
                                            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                                        >
                                            <span className="material-symbols-outlined text-xl">close</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
                <div className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 px-6 sm:px-8 py-5 rounded-b-xl">
                    <div className="flex flex-col sm:flex-row-reverse items-center justify-between gap-3">
                        <button
                            onClick={handleInvite}
                            disabled={isSaving || selectedMembers.length === 0}
                            className="flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-wide hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="truncate">
                                {isSaving ? 'Sending...' : (isEditMode ? 'Send Invites' : 'Create Project & Send Invites')}
                            </span>
                        </button>
                        <button
                            onClick={() => {
                                dispatch(setProjects.triggerRefresh());
                                dispatch(projectEditModeActions.resetEditMode());
                                navigate('/');
                            }}
                            className="flex w-full sm:w-auto min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 text-gray-600 dark:text-gray-300 text-sm font-bold leading-normal tracking-wide hover:bg-gray-200 dark:hover:bg-gray-700/50 transition-colors"
                        >
                            <span className="truncate">{isEditMode ? 'Done' : 'Skip for now'}</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}