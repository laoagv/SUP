import api from './client';

export const changeServices= {
  // POST запрос
  changeKolvo: async (route, newKolvo) => {
    const response = await api.patch(route, newKolvo);

    return response.data;
  }
};

