import { useEffect, useState } from "react"
import { getAllTransacciones } from '../api/transacciones.api';
import { TransaccionesCard } from "./TransaccionesCard";
import { useNavigate } from 'react-router-dom';


export function TransaccionesList() {
  const [transacciones, setTransacciones] = useState([]);
  const navigate = useNavigate();

  useEffect(() =>{
    async function loadTransacciones() {
      const respuesta = await getAllTransacciones();
      setTransacciones(respuesta.data);
    }

    loadTransacciones();
  }, [])
  
  return (
    <div>
      {transacciones.map((transacciones) => (
        <TransaccionesCard key={transacciones.id} transacciones={transacciones} />
      ))}
      <button onClick={() => navigate('/transacciones/form')}>Agregar transacción</button>
    </div>
  )
}
