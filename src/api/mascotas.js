import api from './api';

export function listarMascotas(filtros = {}) {
  return api.get('/mascotas/', { params: filtros }).then(res => res.data);
}

export function verMascota(id) {
  return api.get(`/mascotas/${id}/`).then(res => res.data);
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
  return api.get('/choices/').then(res => res.data);
}