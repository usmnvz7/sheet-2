import axios from 'axios';

const API_URL = 'https://dummyjson.com/products';

export const getProducts = async (limit: number, skip: number, sortBy?: string, searchQuery?: string) => {
  // Определяем URL: если есть запрос, идем в /search, если нет — в основной список
  const url = searchQuery 
    ? `${API_URL}/search` 
    : API_URL;

  const { data } = await axios.get(url, {
    params: { 
      limit, 
      skip, 
      sortBy, 
      q: searchQuery, // dummyjson ожидает параметр 'q' для поиска
      order: 'asc'    // можно добавить сортировку по умолчанию
    }
  });
  
  return data;
};

export const getProductById = async (id: string) => {
  const { data } = await axios.get(`${API_URL}/${id}`);
  return data;
};