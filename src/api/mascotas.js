import api from './api';

// TÚ: implementa acá todas las funciones que hablan con la API (listar, ver, crear, editar, eliminar, comentar, choices)

export function listarMascotas(filtros) {
  // TODO: GET /mascotas/
}

export function verMascota(id) {
  // TODO: GET /mascotas/{id}/
}

export function crearMascota(formData) {
  // TODO: POST /mascotas/
}

export function actualizarMascota(id, formData) {
  // TODO: PATCH /mascotas/{id}/
}

export function eliminarMascota(id) {
  // TODO: DELETE /mascotas/{id}/
}

export function comentarMascota(id, autor, contenido) {
  // TODO: POST /mascotas/{id}/comentar/
}

export function obtenerChoices() {
  // TODO: GET /choices/
}
