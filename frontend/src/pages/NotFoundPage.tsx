import { Link } from "react-router-dom";

/**
 * Component that displays the 404 page
 */
export default function NotFoundPage() {
  return (
    <div className="flex-col text-center justify-center mt-44">
      <h1 className="text-2xl mb-3">This page does not exist</h1>
      <Link to="/" className="text-blue-500">
        Go home
      </Link>
    </div>
  );
}
