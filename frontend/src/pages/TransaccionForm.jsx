import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { getAllUsers } from '../api/user.api';
import { getAllCategorias } from '../api/categoria.api';
import { createTransaccion, deleteTransaccion, getTransaccion, updateTransaccion } from '../api/transacciones.api';
import { useNavigate, useParams } from 'react-router-dom';

export function TransaccionForm() {
  const [usuarios, setUsuarios] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const navigate = useNavigate();
  const params = useParams();

  const { register,
      handleSubmit,
    formState: { errors },
    setValue
  } = useForm();

  useEffect(() => {
    async function loadData(){
      const respuestaUsers = await getAllUsers();
      const respuestaCategorias = await getAllCategorias();
      setUsuarios(respuestaUsers.data);
      setCategorias(respuestaCategorias.data);

      if (params.id) {
        const {data: {monto, tipo, descripcion, fecha, usuario, categoria }} = await getTransaccion(params.id);
        setValue('monto', monto);
        setValue('tipo', tipo);
        setValue('descripcion', descripcion);
        setValue('fecha', fecha);
        setValue('usuario', usuario);
        setValue('categoria', categoria);
      }

    }
    loadData();
  }, [params.id, setValue]);


  


  const onSubmit = handleSubmit(async (data) => {
    if (params.id) {
      await updateTransaccion(params.id, data);
    } else {
      await createTransaccion(data);
    }
    navigate('/transacciones');
  })

  return (
      <div>
        <form onSubmit={onSubmit}>
          <input type="number" placeholder='Ingrese el monto' 
          {...register('monto', { required: true })}
          />
          {errors.monto && <span>Es obligatorio ingresar el monto</span>}

          <select name="tipo" id="" {...register('tipo', { required: true })} >
            <option value="">Seleccione un tipo</option>
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
          {errors.tipo && <span>Es obligatorio seleccionar un tipo</span>}


          <textarea name="descripcion" id="" placeholder="Ingrese la descripción" {...register('descripcion', { required: true })} ></textarea>
          {errors.descripcion && <span>Es obligatorio ingresar una descripción</span>}
          
          <input type="date" 
          {...register('fecha', { required: true })}
          />
          {errors.fecha && <span>Es obligatorio ingresar la fecha</span>}

          <select name="usuarios" id="" {...register('usuario', { required: true })}>
            <option value="">Seleccione un usuario</option>
            {usuarios.map((usuario) => (
              <option key={usuario.id} value={usuario.id}>
                {usuario.username}
              </option>
            ))}
          </select>
          {errors.usuario && <span>Es obligatorio seleccionar un usuario</span>}

          <select name="categorias" id="" {...register('categoria', { required: true })}>
            <option value="">Seleccione una categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id} >
                {categoria.nombre}
              </option>
            ))}
          </select>
          {errors.categoria && <span>Es obligatorio seleccionar una categoría</span>}

          <button>Agregar</button>
        </form>

        {
          params.id && 
          <button onClick={async ()=> {
            const acepted = window.confirm('¿Estás seguro de eliminar esta transacción?');
            if(acepted){
              await deleteTransaccion(params.id);
              navigate('/transacciones');
            }
          }
          }>Eliminar</button>
        }


      </div>
  )
}