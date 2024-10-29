export type Movie = {
  id: number;
  title: string;
  posterUrl?: string;
  imdbRating?: string;
  plot?: string;
  releaseYear: Date;
  duration?: number;
};

export type MovieActor = {
  movieId: number;
  actorId: number;
  movie: Movie;
  actor: Actor;
};

export type Actor = {
  id: number;
  name: string;
  photoUrl : string;
  rating: number;
  bio: string;
  birthDate: string;
  movieActors: MovieActor[];
};
