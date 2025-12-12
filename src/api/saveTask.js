import axios from 'axios';
export default async function saveTask(token, formData) {
    const response = await axios.post('http://localhost:3000/api/task', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
        }
    });
    return response;
}
