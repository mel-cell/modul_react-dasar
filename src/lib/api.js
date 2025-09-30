import axios from 'axios';

const BASE_URL = 'https://restaurant-api.dicoding.dev';

// route list dengan fetch
export const fetchRestaurants = async () => {
  const response = await fetch(`${BASE_URL}/list`);
  if (!response.ok) {
    throw new Error('Failed to fetch restaurants');
  }
  const data = await response.json();
  return data.restaurants;
};
// route detail dengan axios
export const fetchRestaurantDetail = async (id) => {
  const response = await axios.get(`${BASE_URL}/detail/${id}`);
  return response.data.restaurant;
};
// sistem route search
export const searchRestaurants = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    return response.data;
  } catch (error) {
    console.error('Error searching restaurants:', error);
    return { error: true, founded: 0, restaurants: [] };
  }
};
