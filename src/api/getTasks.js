import axios from 'axios';
export default async function getTasks(token, projectId) {
    const response = await axios.get(`http://localhost:3000/api/tasks/${projectId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}