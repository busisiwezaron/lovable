import axios from "axios";

const API_KEY = "423b5507";
const BASE_URL = "https://www.omdbapi.com/";

export const fetchMovies = async (search) => {
  const response = await axios.get(`${BASE_URL}?s=${search}&apikey=${API_KEY}`);
  return response.data.Search;
};

export const fetchMovieDetail = async (id) => {
  const response = await axios.get(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return response.data;
};
