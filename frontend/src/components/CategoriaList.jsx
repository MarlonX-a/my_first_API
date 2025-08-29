import { useEffect, useState } from "react"
import { getAllCategorias } from '../api/categoria.api';
import { CategoriaCard } from "./CategoriaCard";
import { useNavigate } from 'react-router-dom';

export function CategoriaList() {
  const [categorias, setCategorias] = useState([]);
  const navigate = useNavigate();

  useEffect (() => {
    async function loadCategorias() {
      const respuesta = await getAllCategorias();
      setCategorias(respuesta.data);
    }

    loadCategorias();
  }, [])



  return (
    <div>
      {categorias.map((categorias) => (
        <CategoriaCard key={categorias.id} categorias={categorias} /> 
      ))}
      <button onClick={() => navigate('/categorias/form')}>Agregar Categoría</button>
    </div>
  )
}
