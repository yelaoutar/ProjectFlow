import axios from 'axios';
export default async function registerApi(formData) {
    const response = await axios.post('http://localhost:3000/api/register', {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
    });
    return response
}