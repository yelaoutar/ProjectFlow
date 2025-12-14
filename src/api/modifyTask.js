import axios from 'axios';

export default async function modifyTask(token, taskId, taskData) {
    const response = await axios.put(`http://localhost:3000/api/task/${taskId}`, taskData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    });
    return response;
}
