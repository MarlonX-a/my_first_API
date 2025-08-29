import axios from 'axios';

const LoginApi = axios.create({
    baseURL: 'http://localhost:8000/api/api/v1/login/'
})

export const loginUser = (user) => LoginApi.post('/', user);