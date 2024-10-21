export type Movie = {
  id: number;
  title: string;
  posterUrl?: string;
  imdbRating?: string;
  plot?: string;
  releaseYear: string;
  duration?: number;
};

export type Actor = {
  id: number;
  fullname: string;
  photoUrl?: string;
  bio?: string;
  movieActors: MovieActor[];
};

export type MovieActor = {
  movieId: number;
  movie: Movie;
};
