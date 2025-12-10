import { useSelector } from "react-redux";
import { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { setProfile } from "../store/profile";
import updateProfile from "../api/updateProfile";
import uploadProfileImage from "../api/uploadProfileImage";
import { useContext } from "react";
import { AuthContext } from "../store/authContext";

export default function FormProfile({ setUpdated }) {
    const dispatch = useDispatch();
    const profile = useSelector((state) => state.profile.profile);
    const { token } = useContext(AuthContext);
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        major: '',
        bio: ''
    });

    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        if (profile) {
            setFormData({
                full_name: profile.full_name || '',
                email: profile.email || '',
                major: profile.major || '',
                bio: profile.bio || ''
            });
            if (profile.profile_img) {
                setImagePreview(profile.profile_img);
            }
        }
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
            setProfileImage(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            let newProfileImg = profile.profile_img; 
            if (profileImage) {
                const imageResponse = await uploadProfileImage(token, profileImage);
                console.log('Image uploaded:', imageResponse);
                if (imageResponse.data?.profile_img) {
                    newProfileImg = imageResponse.data.profile_img;
                }
            }

           
            const response = await updateProfile(token, formData);
            console.log('Profile updated:', response);

           
            dispatch(setProfile.setProfile({
                ...profile,
                ...formData,
                profile_img: newProfileImg
            }));

            setUpdated(true);
            setProfileImage(null);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleCancel = () => {
        if (profile) {
            setFormData({
                full_name: profile.full_name || '',
                email: profile.email || '',
                major: profile.major || '',
                bio: profile.bio || ''
            });
            setImagePreview(profile.profile_img || null);
            setProfileImage(null);
        }
    };

    return (
        <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                    <div className="relative group cursor-pointer" onClick={handleImageClick}>
                        <div
                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-24 bg-gray-200 dark:bg-gray-700"
                            style={{ backgroundImage: imagePreview ? `url("${imagePreview}")` : 'none' }}
                        >
                            {!imagePreview && (
                                <div className="flex items-center justify-center h-full">
                                    <span className="material-symbols-outlined text-gray-400 text-3xl">person</span>
                                </div>
                            )}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                            className="hidden"
                        />
                    </div>
                </div>
                <div className="flex-grow w-full">
                    <div className="flex flex-col gap-2">
                        <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="full-name">Full Name</label>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="full-name" name="full_name" placeholder="Enter your full name" value={formData.full_name} onChange={handleChange} />
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="email">Email Address</label>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg  text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="email" name="email" placeholder="Enter your email" type="email" readOnly value={formData.email} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="role">Role / Major</label>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary h-12 placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 text-base font-normal leading-normal" id="role" name="major" placeholder="e.g., Computer Science" value={formData.major} onChange={handleChange} />
                </div>
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-slate-900 dark:text-slate-200 text-sm font-medium leading-normal" htmlFor="bio">Bio</label>
                <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-slate-900 dark:text-slate-200 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/50 focus:border-primary min-h-28 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal" id="bio" name="bio" placeholder="Tell us a little about yourself..." value={formData.bio} onChange={handleChange}></textarea>
            </div>

            <div className="flex items-center justify-end gap-4 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-transparent text-slate-600 dark:text-slate-300 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-slate-100 dark:hover:bg-slate-800" type="button" onClick={handleCancel}>
                    <span className="truncate">Cancel</span>
                </button>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-11 px-6 bg-primary text-slate-50 text-sm font-bold leading-normal tracking-[-0.015em] hover:bg-primary/90" type="submit">
                    <span className="truncate">Save Changes</span>
                </button>
            </div>
        </form>
    )
}