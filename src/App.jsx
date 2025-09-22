import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from './Componentes/Login.jsx';
import Registro from './Componentes/Registro.jsx';
import Inicio from "./Inicio.jsx";
import Perfil from "./Perfil.jsx";
import Busqueda from "./Busqueda.jsx";
import Explorar from "./Explorar.jsx";

const App=()=> (
    <BrowserRouter>

        <Routes>
            <Route exact path='/' element={<Login/>}/>
            <Route path='/Registro' element={<Registro/>}/>
            <Route path='/Inicio' element={<Inicio/>}/>
            <Route path='/Perfil' element={<Perfil/>}/>
            <Route path='/Busqueda' element={<Busqueda/>}/>
            <Route path='/Explorar' element={<Explorar/>}/>

        </Routes>


    </BrowserRouter>    
)
export default App;