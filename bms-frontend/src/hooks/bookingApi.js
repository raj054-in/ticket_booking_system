import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createMovie,
  createShow,
  createTheater,
  getAllMovies,
  getAllTheaters,
  getMovieById,
  getShowById,
  getShowsByMovieDate,
  getTheaterById,
  getTheatersByState,
  getTopMovies,
} from "../apis";

export const useMovies = () =>
  useQuery({
    queryKey: ["movies"],
    queryFn: async () => (await getAllMovies()).data,
  });

export const useTopMovies = () =>
  useQuery({
    queryKey: ["top-movies"],
    queryFn: async () => (await getTopMovies()).data,
  });

export const useMovie = (id) =>
  useQuery({
    queryKey: ["movies", id],
    queryFn: async () => (await getMovieById(id)).data,
    enabled: Boolean(id),
  });

export const useShowsByMovieDate = (movieId, date) =>
  useQuery({
    queryKey: ["shows", movieId, date],
    queryFn: async () => (await getShowsByMovieDate(movieId, date)).data,
    enabled: Boolean(movieId && date),
  });

export const useShow = (id) =>
  useQuery({
    queryKey: ["shows", id],
    queryFn: async () => (await getShowById(id)).data,
    enabled: Boolean(id),
  });

export const useTheaters = () =>
  useQuery({
    queryKey: ["theaters"],
    queryFn: async () => (await getAllTheaters()).data,
  });

export const useTheatersByState = (state) =>
  useQuery({
    queryKey: ["theaters", "state", state],
    queryFn: async () => (await getTheatersByState(state)).data,
    enabled: Boolean(state),
  });

export const useTheater = (id) =>
  useQuery({
    queryKey: ["theaters", id],
    queryFn: async () => (await getTheaterById(id)).data,
    enabled: Boolean(id),
  });

export const useCreateMovie = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (movie) => (await createMovie(movie)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
      queryClient.invalidateQueries({ queryKey: ["top-movies"] });
    },
  });
};

export const useCreateShow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (show) => (await createShow(show)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["shows"] }),
  });
};

export const useCreateTheater = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (theater) => (await createTheater(theater)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["theaters"] }),
  });
};
