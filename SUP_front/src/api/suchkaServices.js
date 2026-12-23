import api from './client';

export const suchkaServices= {
  // GET запрос
  getAllSuchka: async (date) => {
    const response = await api.get('/suchka?date='+date);

    return response.data;
  },

  // POST запрос
  createSuchka: async (plataData) => {
    const response = await api.post('/suchka/', plataData);
    return response.data;
  }
};

