import api from './client';

export const plataServices= {
  // GET запрос
  getAllNaPomoyku: async (date) => {
    const response = await api.get('/napomoyku?date='+date);
    return response.data;
  },

  // POST запрос
  createNaPomoyku: async (plataData) => {
    const response = await api.post('/napomoyku/', plataData);
    return response.data;
  }
};

