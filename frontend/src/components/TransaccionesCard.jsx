import { useNavigate } from 'react-router-dom';

export function TransaccionesCard({ transacciones }) {
  const navigate = useNavigate();

  return (
    <div style={{ border: '1px solid #ccc', 
    borderRadius: '5px', 
    padding: '10px', 
    margin: '10px 0' }}

    onClick={()=> navigate(`/transacciones/${transacciones.id}`) }
    >
        <h1>{transacciones.descripcion}</h1>
        <p>{transacciones.monto}</p>
        <hr />
    </div>
  )
}
