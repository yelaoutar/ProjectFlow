import axios from 'axios';
export default async function getRoadMaps(token, user_id) {
    const response = await axios.get('http://localhost:3000/api/get-roadmaps/' + user_id, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}
