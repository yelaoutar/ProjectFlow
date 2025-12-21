import axios from 'axios';
export default async function getRoadMap(projectId) {
    const response = await axios.get(`http://localhost:8000/generate-roadmap/${projectId}`);
    console.log(response.data);
    return response.data;
}