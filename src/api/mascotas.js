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
  return api.delete(`/mascotas/${id}/`);
}

export function comentarMascota(id, autor, contenido) {
  return api.post(`/mascotas/${id}/comentar/`, { autor, contenido }).then(res => res.data);
}

export function obtenerChoices() {
  return api.get('/choices/').then(res => res.data);
}
