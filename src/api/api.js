import axios from 'axios';

// TÚ: configura acá la instancia base de axios (baseURL de la API de mascotas)
const api = axios.create({
  baseURL: '', // https://mascotas.pythonanywhere.com/api
});

export default api;
