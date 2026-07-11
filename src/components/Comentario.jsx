function Comentario({ comentario }) {
  return (
    <div className="comentario">
      <strong>{comentario.autor}</strong>
      <p>{comentario.contenido}</p>
    </div>
  );
}

export default Comentario;
