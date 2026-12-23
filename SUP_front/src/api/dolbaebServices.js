import api from './client';

export const dolbaebServices= {
  // GET запрос
  getAllDolbaeb: async () => {
    const response = await api.get('/dolbaeb');
    return response.data;
  },
}
