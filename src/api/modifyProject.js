import axios from 'axios';

export default async function modifyProject(token, projectId, updatedData) {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    if (updatedData instanceof FormData) {
        config.headers['Content-Type'] = 'multipart/form-data';
    }

    const response = await axios.put(`http://localhost:3000/api/project/${projectId}`, updatedData, config);
    return response;
}
