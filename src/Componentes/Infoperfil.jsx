import perfil from '../imagenes/perfil.png';
import '../Style/Infoperfil.css';

const Infoperfil = () => (
  <div className="info-perfil">
    <img src={perfil} alt="perfil" />

    <div className="info-perfil-data">
      <h2>dairon mancera</h2>
      <p>el brhuuu</p>
      
      <div className="info-perfil-buttons">
        <button>editar perfil</button>
      </div>
                                                      
      <div className='estadisticas'>
        <p><strong>1000</strong> <span>seguidores</span></p>
        <p><strong>500</strong> <span>seguidos</span></p>
        <p><strong>50</strong> <span>publicaciones</span></p>
      </div>
    </div>
  </div>
);

export default Infoperfil;