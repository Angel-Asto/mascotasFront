// COMPAÑERA: filtros de búsqueda (estado, tipo_animal, search).
// Debe llamar onFiltrar({estado, tipo_animal, search}) cuando cambien.
import { useState } from 'react';

function FiltroBar({ onFiltrar }) {
  const [search, setSearch] = useState('');
  const [estado, setEstado] = useState('');
  const [tipoAnimal, setTipoAnimal] = useState('');

  const aplicar = () => {
    const filtros = {};
    if (search) filtros.search = search;
    if (estado) filtros.estado = estado;
    if (tipoAnimal) filtros.tipo_animal = tipoAnimal;
    onFiltrar(filtros);
  };

  return (
    <div className="filtro-bar">
      <input
        placeholder="Buscar por nombre"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select value={estado} onChange={e => setEstado(e.target.value)}>
        <option value="">Todos los estados</option>
        <option value="perdida">Perdida</option>
        <option value="adopcion">En adopción</option>
        <option value="adoptada">Adoptada</option>
      </select>
      <select value={tipoAnimal} onChange={e => setTipoAnimal(e.target.value)}>
        <option value="">Todos los tipos</option>
        <option value="perro">Perro</option>
        <option value="gato">Gato</option>
        <option value="otro">Otro</option>
      </select>
      <button onClick={aplicar}>Filtrar</button>
    </div>
  );
}

export default FiltroBar;
