import Menu from './Componentes/Menu.jsx';
import '../src/Style/Explorar.css'
import Infoexplorar from './Componentes/Infoexplorar.jsx';

const Explorar = () => {
  return (
    <div className='explorar-container'>
      <Menu />

      <Infoexplorar />
    </div>
  );
};

export default Explorar;