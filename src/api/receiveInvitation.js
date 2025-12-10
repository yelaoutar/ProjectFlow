import axios from "axios";

export const receiveInvitation = async (id, token) => {
    const response = await axios.get(`http://localhost:3000/api/invitation/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
}