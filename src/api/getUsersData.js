import axios from 'axios';
export default async function getUsersData(token) {
    const response = await axios.get('http://localhost:3000/api/users-email', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}