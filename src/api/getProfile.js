import axios from 'axios';
export default async function getProfile(token) {
    const response = await axios.get('http://localhost:3000/api/profile', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}