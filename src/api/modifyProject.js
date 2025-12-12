import axios from 'axios';

export default async function modifyProject(token, projectId, updatedData) {
    const response = await axios.put(`http://localhost:3000/api/project/${projectId}`, updatedData, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}
