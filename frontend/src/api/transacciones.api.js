import axios from 'axios';

const TransaccionApi = axios.create({
    baseURL: 'http://localhost:8000/api/api/v1/transaccion/'
})

export const getAllTransacciones = () => TransaccionApi.get('/');
export const createTransaccion = (transaccion) => TransaccionApi.post('/', transaccion);
export const deleteTransaccion = (id) => TransaccionApi.delete(`/${id}/`);
export const getTransaccion = (id) => TransaccionApi.get(`/${id}/`);
export const updateTransaccion = (id, transaccion) => TransaccionApi.put(`/${id}/`, transaccion);