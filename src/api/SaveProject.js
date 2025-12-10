import axios from 'axios';
export default async function saveProject(token, formData) {
    const response = await axios.post('http://localhost:3000/api/project', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
        }
    });
    return response;
}