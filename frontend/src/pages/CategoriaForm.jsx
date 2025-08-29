import { useForm } from 'react-hook-form';
import { getAllUsers } from '../api/user.api';
import { useEffect, useState} from 'react';
import { createCategoria, deleteCategoria, updateCategoria, getCategoria } from '../api/categoria.api';
import { useNavigate, useParams } from 'react-router-dom';

export function CategoriaForm() {

  const [usuarios, setUsuarios] = useState([]);
  const navigate = useNavigate();
  const params = useParams();

  const { register,
     handleSubmit,
     formState: { errors },
     setValue
    } = useForm();

  useEffect(() => {
    async function loadData(){
      const respuesta = await getAllUsers();
      setUsuarios(respuesta.data);
      if (params.id) {
        const {data: {nombre, color, usuario }} = await getCategoria(params.id);
        setValue('nombre', nombre);
        setValue('color', color);
        setValue('usuario', usuario);
      }
    }
    loadData();
  }, [params.id, setValue]);


    const onSubmit = handleSubmit(async (data) => {

      if (params.id) {
        await updateCategoria(params.id, data);
      }else{
        await createCategoria(data);
      }
      navigate('/categorias')
    });
  return (
      
      <div>
        <form onSubmit={onSubmit}>
          <input type="text" placeholder='Ingrese el Nombre' 
          {...register('nombre', { required: true })}
          />
          {errors.nombre && <span>Es obligatorio ingresar el nombre</span>}

          <input type="text" placeholder='Ingrese el Color' 
          {...register('color', { required: true })}
          />
          {errors.color && <span>Es obligatorio ingresar el color</span>}

          <select {...register('usuario', { required: true})}>
            <option value="">Seleccione un Usuario</option>
            {usuarios.map((usuario) => (
              <option key={usuario.id} value={usuario.id}>
                {usuario.username}
              </option>
            ))}
          </select>
            {errors.usuario && <span>Es obligatorio seleccionar un usuario</span>}
          <button>Guardar</button>

        </form>
        

        {params.id && (
          <button onClick={async () => {
            const acepted = window.confirm('¿Estás seguro de eliminar esta categoría?');

            if (acepted) {
              await deleteCategoria(params.id);
              navigate('/categorias');
            }
          }}>
            Eliminar
          </button>
        )}

      </div>
  )
}
