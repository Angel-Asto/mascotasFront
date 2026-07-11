// COMPAÑERA: tarjeta visual de una mascota. Recibe la mascota por props.
function MascotaCard({ mascota }) {
  return (
    <div className="mascota-card">
      <img src={mascota.imagen} alt={mascota.nombre} />
      <h3>{mascota.nombre}</h3>
      <p className="estado">{mascota.estado}</p>
      <p>{mascota.tipo_animal} · {mascota.sexo} · {mascota.tamano}</p>
    </div>
  );
}

export default MascotaCard;
