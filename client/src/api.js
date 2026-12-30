import axios from 'axios';

const isStatic = import.meta.env.VITE_STATIC === 'true';

export const staticMode = isStatic;

export const fetchAllContent = async () => {
  if (isStatic) {
    const response = await axios.get(`${import.meta.env.BASE_URL}content.json`);
    return response.data;
  }
  const response = await axios.get('/api/content');
  return response.data;
};

export const fetchDayContent = async (dayNumber) => {
  if (isStatic) {
    const all = await fetchAllContent();
    const item = all.find((c) => c.day_number === parseInt(dayNumber));
    if (!item) throw new Error('Content not found');
    return item;
  }
  const response = await axios.get(`/api/content/${dayNumber}`);
  return response.data;
};
