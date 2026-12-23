import api from './client';

export const pomoykaServices= {
  // GET запрос
  getAllPomoyka: async (date) => {
    const response = await api.get('/pomoyka?date='+date);
    return response.data;
  },

  // POST запрос
  createPomoyka: async (plataData) => {
    const response = await api.post('/pomoyka/', plataData);
    return response.data;
  }
};

