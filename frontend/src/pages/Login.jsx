import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/login.api";
import { useForm } from 'react-hook-form'; 


export function Login() {

  const navigate = useNavigate();
  const {register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const iniciarSesion = handleSubmit(async (data) => {
    try {
      const respuesta = await loginUser(data);
      alert(respuesta.data.message || 'Bienvenido');
      navigate('/categorias');
    } catch (error) {
      alert(error.response?.data?.error || 'Error al iniciar sesión');
    }
    
  });

  return (
    <div>
        <form onSubmit={iniciarSesion}>
            <h1>Login</h1>
            <input type="text" placeholder="Username"
              {...register('username', { required: true })}
            />
            {errors.username && <span>Esta campo es obligatorio</span> }
            <input type="password" placeholder="Password" 
            {...register('password', { required: true })}
            />
            {errors.password && <span>Esta campo es obligatorio</span>}

            <button>Login</button>
        </form>
    </div>
  )
}
