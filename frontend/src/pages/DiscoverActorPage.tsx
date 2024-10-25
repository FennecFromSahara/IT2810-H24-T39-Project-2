

import ActorSearchOptions from '../components/discoverActors/ActorSearchOptions';
import ActorSection from '../components/discoverActors/ActorSection';

export default function DiscoverActorsPage() {
  return (
    <div className="flex-col items-center justify-center">
      <h1 className="text-4xl text-center m-10 mx-auto">Discover actors</h1>
      <div className="flex flex-col md:flex-row justify-center">
        <ActorSearchOptions />
        <ActorSection />
      </div>
    </div>
  );
}
