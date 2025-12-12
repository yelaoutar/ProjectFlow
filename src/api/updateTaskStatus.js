import axios from 'axios';

export default async function updateTaskStatus(token, taskId, newStatus) {
    const response = await axios.put(`http://localhost:3000/api/task/${taskId}`, { status: newStatus }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}