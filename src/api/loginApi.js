import axios from 'axios';
export default async function loginApi(formData) {
    const response = await axios.post('http://localhost:3000/api/login', {
        email: formData.email,
        password: formData.password,
    });
    return response
}