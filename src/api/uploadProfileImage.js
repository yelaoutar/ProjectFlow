import axios from 'axios';

export default async function uploadProfileImage(token, imageFile) {
    const formData = new FormData();
    formData.append('profile_img', imageFile);

    const response = await axios.post('http://localhost:3000/api/profile/upload-image', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
        }
    });
    return response;
}

