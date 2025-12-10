import axios from 'axios';

export async function getNotifications(token) {
    const response = await axios.get('http://localhost:3000/api/notifications', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}

export async function markAllNotificationsRead(token) {
    const response = await axios.put('http://localhost:3000/api/notifications/read-all', {}, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response;
}

