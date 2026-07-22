import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listarMascotas } from '../api/mascotas';
import MascotaCard from '../components/MascotaCard';
import FiltroBar from '../components/FiltroBar';
import Loading from '../components/Loading';

function ListaMascotas() {
  const [mascotas, setMascotas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtros, setFiltros] = useState({});

  useEffect(() => {
    setCargando(true);
    setError(null);
    listarMascotas(filtros)
      .then(data => {
        setMascotas(data.results || data || []);
      })
      .catch(err => {
        console.error('Error al listar mascotas:', err);
        setError(err.message);
      })
      .finally(() => setCargando(false));
  }, [filtros]);

  return (
    <div>
      <h1>Mascotas</h1>

      <FiltroBar onFiltrar={setFiltros} />

      {cargando && <Loading />}
      {error && <p>Error: {error}</p>}

      {!cargando && !error && (
        <div className="lista-mascotas">
          {mascotas.map(m => (
            <Link key={m.id} to={`/mascota/${m.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <MascotaCard mascota={m} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default ListaMascotas;