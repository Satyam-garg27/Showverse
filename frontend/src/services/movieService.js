import api from "./api";

const API_URL = "/movies";

export const getMovies = (search, genre, page) => {
  return api.get(
    `${API_URL}?search=${search}&genre=${genre}&page=${page}&limit=8`
  );
};

export const getMovie = (id) => {
  return api.get(`${API_URL}/${id}`);
};

export const createMovie = (movie) => {
  return api.post(API_URL, movie);
};

export const updateMovie = (id, movie) => {
  return api.put(`${API_URL}/${id}`, movie);
};

export const deleteMovie = (id) => {
  return api.delete(`${API_URL}/${id}`);
};