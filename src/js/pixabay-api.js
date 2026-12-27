import axios from 'axios';

const API_KEY = '59268213-c575a079f3309246a432a4648';
const cache = new Map();
const cacheTime = 24 * 60 * 60 * 1000;

export async function getImagesByQuery(query, page) {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY');
  }

  const cacheKey = JSON.stringify([query, page]);
  const cached = cache.get(cacheKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  const { data } = await axios.get('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
      page,
      per_page: 15,
    },
    timeout: 15000,
  });

  if (!Array.isArray(data?.hits) || !Number.isFinite(data.totalHits)) {
    throw new Error('Invalid Pixabay response');
  }

  cache.set(cacheKey, { data, expiresAt: Date.now() + cacheTime });
  return data;
}
