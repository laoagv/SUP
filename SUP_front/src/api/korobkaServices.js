import api from './client';
export const korobkaServices= {
  // GET запрос
  getAllKorobka: async () => {
    const response = await api.get('/korobka');
    return response.data;
  },
  createKorobka: async (korobkaData) => {
    const response = await api.post('/korobka/', korobkaData);
    return response.data;
  },
  sendPlates: async (plateData, korobka_id) => {
    const response = await api.patch('/korobka/'+korobka_id.toString()+'/', plateData)  
    return response.data;
  }
}
