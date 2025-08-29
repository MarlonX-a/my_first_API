import { useNavigate } from 'react-router-dom';

export function CategoriaCard( { categorias }) {
  const navigate = useNavigate();
  return (
    <div 
    style={{ border: '1px solid #ccc',
      borderRadius: '5px', 
      padding: '10px', 
      margin: '10px 0' }}
    onClick={() => navigate(`/categorias/${categorias.id}`)}
    >
      <h1> {categorias.nombre} </h1>
      <hr />
    </div>
  )
}
