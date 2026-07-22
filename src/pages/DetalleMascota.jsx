import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { verMascota, eliminarMascota, comentarMascota } from '../api/mascotas';
import Comentario from '../components/Comentario';
import FormComentario from '../components/FormComentario';
import Loading from '../components/Loading';

function DetalleMascota() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mascota, setMascota] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarMascota = () => {
    setCargando(true);
    verMascota(id)
      .then(data => setMascota(data))
      .catch(err => setError(err.message))
      .finally(() => setCargando(false));
  };

  useEffect(() => {
    cargarMascota();
  }, [id]);

  const handleComentar = (autor, contenido) => {
    return comentarMascota(id, autor, contenido).then(() => cargarMascota());
  };

  const handleEliminar = () => {
    eliminarMascota(id).then(() => navigate('/'));
  };

  if (cargando) return <Loading />;
  if (error) return <p>No se encontró la mascota.</p>;
  if (!mascota) return null;

  return (
    <div>
      <img src={mascota.imagen} alt={mascota.nombre} width="250" />
      <h1>{mascota.nombre}</h1>
      <p>{mascota.descripcion}</p>
      <p>Estado: {mascota.estado}</p>
      <p>Tipo: {mascota.tipo_animal} · Sexo: {mascota.sexo} · Tamaño: {mascota.tamano}</p>

      <button onClick={() => navigate(`/editar/${id}`)}>Editar</button>
      <button onClick={handleEliminar}>Eliminar</button>

      <h2>Comentarios</h2>
      {mascota.comentarios && mascota.comentarios.map(c => (
        <Comentario key={c.id} comentario={c} />
      ))}

      <FormComentario onEnviar={handleComentar} />
    </div>
  );
}

export default DetalleMascota;