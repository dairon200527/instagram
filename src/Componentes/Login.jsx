import '../Style/Login.css';
import login from '../imagenes/login.png';
import { Link } from 'react-router-dom';

const Login=()=> (
    
        <div className="login">
            <img src={login} alt="logo" />
            <form>
                <h1>instragram</h1>
                <input type="text" placeholder="Usuario" />
                <input type="password" placeholder="Cotraseña" />
                <button type="submit">iniciar sesion</button>

                    <p>
                        ¿ya tienes una cuenta? {" "}
                        <Link to="/Registro">Registrate</Link>
                    </p>
            </form>    
        </div>
    
)
export default Login;