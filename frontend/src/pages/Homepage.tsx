import Hero from '../components/layout/Hero';
import FeaturedMovie from '../components/FeaturedMovie';
import MovieCard from '../components/cards/MovieCard';
import ActorCard from '../components/cards/ActorCard';

export default function Homepage() {
  return (
    <div>
      <FeaturedMovie />
      <Hero>
        <h1>Popular Movies</h1>
        <MovieCard />
      </Hero>
      <Hero>
        <ActorCard />
      </Hero>
      <Hero>
        <h1>New Movies</h1>
        <MovieCard />
      </Hero>
    </div>
  );
}
