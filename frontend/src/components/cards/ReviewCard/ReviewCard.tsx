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

interface ReviewCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  review: Review;
  username: string;
  header: "title" | "username";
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
}: ReviewCardProps) {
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
            data-testid="movie-details-delete-review-button"
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Delete review</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
