import { useForm } from 'react-hook-form';
import { createUser } from '../api/user.api';
import { useNavigate } from 'react-router-dom';
 
export function Register() {

  const { register,
    handleSubmit,
    formState: { errors }
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = handleSubmit(async (data) => {
    await createUser(data);
    navigate('/login');
  })

  return (
    <div>
      <form onSubmit={onSubmit}>
        <h1>Register</h1>
        <input type="text" placeholder="Username" 
        {...register('username', { required: true })}
        />
        {errors.username && <span>Obligatorio ingresar el nombre de usuario</span>}

        <input type="password" placeholder="Password" 
        {...register('password', { required: true })}
        />
        {errors.password && <span>Obligatorio ingresar la contraseña</span>}
        
        <button>Register</button>
      </form>
    </div>
  )
}
