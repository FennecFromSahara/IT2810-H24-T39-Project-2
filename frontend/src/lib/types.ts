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
  fullname: string;
  imageurl: string;
  description: string;
  birthdate: string;
  nationality: string;
  movieActors: MovieActor[];
  Country: {
    name: string;
  };
};
