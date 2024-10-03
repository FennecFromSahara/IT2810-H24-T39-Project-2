export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="mx-auto text-center">
        <h3 className="text-xl font-semibold mb-4">IMDB++</h3>
        <ul className="space-y-2">
          <li>
            <a href="#" className="text-gray-400 hover:text-white">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white">
              Discover
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white">
              Actors
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white">
              Watchlist
            </a>
          </li>
        </ul>
      </div>
      <div className="mt-8 border-t border-gray-800 pt-8 text-center text-gray-400">
        <p>&copy; 2024 IMDB++. All rights reserved.</p>
      </div>
    </footer>
  );
}
