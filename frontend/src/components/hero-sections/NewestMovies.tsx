import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";

const movies = [
  { posterUrl: "url1", title: "Movie1", rating: 2, releaseDate: "2023-01-01" },
  { posterUrl: "url2", title: "Movie2", rating: 3, releaseDate: "2023-02-01" },
  { posterUrl: "url3", title: "Movie3", rating: 4, releaseDate: "2023-03-01" },
  { posterUrl: "url4", title: "Movie4", rating: 5, releaseDate: "2023-04-01" },
  { posterUrl: "url5", title: "Movie5", rating: 1, releaseDate: "2023-05-01" },
  { posterUrl: "url6", title: "Movie6", rating: 2, releaseDate: "2023-06-01" },
  { posterUrl: "url7", title: "Movie7", rating: 3, releaseDate: "2023-07-01" },
  { posterUrl: "url8", title: "Movie8", rating: 4, releaseDate: "2023-08-01" },
  { posterUrl: "url9", title: "Movie9", rating: 5, releaseDate: "2023-09-01" },
  {
    posterUrl: "url10",
    title: "Movie10",
    rating: 1,
    releaseDate: "2023-10-01",
  },
  {
    posterUrl: "url11",
    title: "Movie11",
    rating: 2,
    releaseDate: "2023-11-01",
  },
  {
    posterUrl: "url12",
    title: "Movie12",
    rating: 3,
    releaseDate: "2023-12-01",
  },
  {
    posterUrl: "url13",
    title: "Movie13",
    rating: 4,
    releaseDate: "2022-01-01",
  },
  {
    posterUrl: "url14",
    title: "Movie14",
    rating: 5,
    releaseDate: "2022-02-01",
  },
  {
    posterUrl: "url15",
    title: "Movie15",
    rating: 1,
    releaseDate: "2022-03-01",
  },
  {
    posterUrl: "url16",
    title: "Movie16",
    rating: 2,
    releaseDate: "2022-04-01",
  },
  {
    posterUrl: "url17",
    title: "Movie17",
    rating: 3,
    releaseDate: "2022-05-01",
  },
  {
    posterUrl: "url18",
    title: "Movie18",
    rating: 4,
    releaseDate: "2022-06-01",
  },
  {
    posterUrl: "url19",
    title: "Movie19",
    rating: 5,
    releaseDate: "2022-07-01",
  },
  {
    posterUrl: "url20",
    title: "Movie20",
    rating: 1,
    releaseDate: "2022-08-01",
  },
];

const newestMovies = movies
  .sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
  )
  .slice(0, 4);

export default function NewestMovies() {
  return (
    <Hero>
      <h1>New Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {newestMovies.map((movie, index) => (
          <MovieCard
            key={index}
            posterUrl={movie.posterUrl}
            title={movie.title}
            rating={movie.rating}
          />
        ))}
      </div>
    </Hero>
  );
}
