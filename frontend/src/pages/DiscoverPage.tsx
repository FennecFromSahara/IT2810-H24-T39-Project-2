import SearchOptions from "../components/discover/SearchOptions";
import MovieSection from "../components/discover/MovieSection";

export default function DiscoverPage() {
  return (
    <div className="flex-col items-center justify-center">
      <h1 className="text-4xl text-center m-10 mx-auto">Discover movies</h1>
      <div className="flex flex-col md:flex-row justify-between">
        <SearchOptions />
        <MovieSection />
      </div>
    </div>
  );
}
