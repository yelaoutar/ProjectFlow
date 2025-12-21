import axios from 'axios';
export default async function saveRoadMaps(token, roadmap, project_id) {
    const response = await axios.post('http://localhost:3000/api/save-roadmap', {
        roadmap,
        project_id,
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}