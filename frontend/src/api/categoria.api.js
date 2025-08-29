import axios from 'axios';

const CategoriaApi = axios.create({
  baseURL: 'http://localhost:8000/api/api/v1/categoria/'
});

export const getAllCategorias = () => CategoriaApi.get('/');
export const createCategoria = (categoria) => CategoriaApi.post('/', categoria);
export const deleteCategoria = (id) => CategoriaApi.delete(`/${id}/`);
export const getCategoria = (id) => CategoriaApi.get(`/${id}/`);
export const updateCategoria = (id, categoria) => CategoriaApi.put(`/${id}/`, categoria);
