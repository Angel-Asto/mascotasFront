import { useEffect, useState } from 'react';
import { listarMascotas } from '../api/mascotas';

function ListaMascotas() {
  const [mascotas, setMascotas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    listarMascotas()
      .then(data => {
        console.log(data); // <-- esto lo vas a ver en la consola del navegador
        setMascotas(data.results);
      })
      .finally(() => setCargando(false));
  }, []);

  if (cargando) return <p>Cargando...</p>;

  return (
    <div>
      <h1>Mascotas</h1>
      {mascotas.map(m => (
        <p key={m.id}>{m.nombre}</p>
      ))}
    </div>
  );
}

export default ListaMascotas;