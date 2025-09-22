import "../Style/Registro.css";
import { Link } from 'react-router-dom';

const Registro=()=> (
    
        <div className="registro">
             
            <form>
                <h1>instagram</h1> 
                
                <input type="email" placeholder="Correo electronico" />
                <input type="password" placeholder="Contraseña" />
                <input type="text" placeholder="Nombre completo" />
                <input type="text" placeholder="Nombre de usuario" />
                <button type="submit">Registrarse</button>
            </form>
            <p>¿Ya tienes una cuenta? <Link to="/">Iniciar sesión</Link></p>
        </div>
)

export default Registro;