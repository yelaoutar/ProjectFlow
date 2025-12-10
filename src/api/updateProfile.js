import axios from 'axios';
export default async function updateProfile(token, formData) {
    const response = await axios.patch('http://localhost:3000/api/profile', formData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}