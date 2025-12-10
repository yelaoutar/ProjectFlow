import axios from "axios";

export default async function sendAnvitation(token, project_id, emails) {
    const response = await axios.post(`http://localhost:3000/api/project/${project_id}/invite`, {
        emails
    }, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}