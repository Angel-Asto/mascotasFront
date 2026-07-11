import { useState } from 'react';

function FormComentario({ onEnviar }) {
  const [autor, setAutor] = useState('');
  const [contenido, setContenido] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onEnviar(autor, contenido).then(() => {
      setAutor('');
      setContenido('');
    });
  };

  return (
    <form onSubmit={handleSubmit} className="form-comentario">
      <input
        value={autor}
        onChange={e => setAutor(e.target.value)}
        placeholder="Tu nombre"
      />
      <textarea
        value={contenido}
        onChange={e => setContenido(e.target.value)}
        placeholder="Escribe un comentario"
      />
      <button type="submit">Comentar</button>
    </form>
  );
}

export default FormComentario;