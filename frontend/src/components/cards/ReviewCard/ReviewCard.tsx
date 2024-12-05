import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDeleteReview } from "@/hooks/useReview";
import { Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../ui/button";
import { Review } from "@/lib/types";
import { useState } from "react";

interface MovieCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  /**
   * Review object containing review details
   */
  review: Review;
  /**
   * Username of the currently logged in user
   */
  username: string;
  /**
   * Wether to render the title or username in the header
   */
  header: "title" | "username";

  /**
   * Refetch function to refetch the reviews
   */
  refetch: () => void;
  /**
   * Function to reset the page after deleting a review
   */
  resetPage: () => void;

  /**
   * Test id for the review card
   */
  "data-testid"?: string;
}

/**
 * Review card component to display review details
 */
export default function ReviewCard({
  review,
  username,
  header,
  refetch,
  resetPage,
}: MovieCardProps) {
  const { deleteReview } = useDeleteReview();

  const [error, setError] = useState<string | null>(null);

  const handleDeleteReview = async (reviewId: number) => {
    try {
      await deleteReview({ variables: { id: reviewId } });
      resetPage();
      refetch();
    } catch {
      setError("Failed to delete review");
    }
  };

  return (
    <Card
      key={review.id}
      data-testid="movie-details-review-card"
      className="relative"
    >
      <CardHeader>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <CardTitle className="flex justify-between items-center">
          {header === "username" ? (
            // Render Reviewer's Username
            <span data-testid="movie-details-review-username">
              {review.user.username}
            </span>
          ) : (
            // Render Movie Title
            <Link
              to={`/movies/${review.movie.id}`}
              className="font-semibold underline"
            >
              {review.movie.title}
            </Link>
          )}
          {/* Review Rating */}
          <span
            className="flex items-center font-normal"
            data-testid="movie-details-review-rating"
          >
            <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
            {
              review.rating
            }/10
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Review Text */}
        <p data-testid="movie-details-review-text">{review.review}</p>
      </CardContent>
      <CardFooter className="justify-between">
        <time
          className="text-sm text-muted-foreground mt-2"
          data-testid="movie-details-review-date"
          dateTime={new Date(review.reviewDate).toISOString()}
        >
          {new Date(review.reviewDate)
            .toLocaleDateString("en-GB", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
            })
            .replace(/\//g, ".")}
        </time>
        {review.user.username === username && (
          <Button
            onClick={() => handleDeleteReview(review.id)}
            size="icon"
            variant="destructive"
            className="h-8 w-8"
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete review</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
