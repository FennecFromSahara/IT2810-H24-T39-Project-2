import { useParams } from "react-router-dom";
import Hero from "@/components/layout/Hero";
import {
  Star,
  Calendar,
  Clock,
  Send,
  Plus,
  Minus,
  LogsIcon,
  Trash2,
  Loader2,
} from "lucide-react";
import {
  CardContent,
  CardHeader,
  Card,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { useMovie } from "@/hooks/useMovie";
import * as React from "react";
import useIMDBStore from "@/lib/store/IMDBStore";
import {
  useAddReview,
  useDeleteReview,
  useReviews,
  PostReviewData,
} from "@/hooks/useReview";
import { Link } from "react-router-dom";
import {
  useAddToWatchlist,
  useRemoveFromWatchlist,
} from "@/hooks/useWatchlist";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const movieId = parseInt(id || "", 10);
  const {
    userInfo: { username },
  } = useIMDBStore();

  const {
    movie,
    loading: movieLoading,
    error: movieError,
  } = useMovie({ id: movieId });

  const {
    data: reviewsData,
    loading: reviewsLoading,
    error: reviewsError,
  } = useReviews(movieId, undefined);

  const { addMovie } = useAddToWatchlist();
  const { removeMovie } = useRemoveFromWatchlist();

  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    if (movie) {
      setInWatchlist(movie?.WatchlistEntry.length > 0);
    }
  }, [movie]);

  const [rating, setRating] = React.useState<number>();
  const [reviewText, setReviewText] = React.useState("");

  const handleAddToWatchlist = () => {
    if (movie != null) {
      addMovie(movie.id);
      setInWatchlist(true);
    }
  };

  const handleRemoveFromWatchlist = () => {
    if (movie != null) {
      removeMovie(movie.id);
      setInWatchlist(false);
    }
  };

  const { addReview } = useAddReview();
  const { deleteReview } = useDeleteReview();

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const data: PostReviewData = {
      movieId,
      review: reviewText,
      rating: rating || 0,
    };

    try {
      const res = await addReview({ variables: data });
      console.log("Review posted successfully:", res.data?.addReview);
      setRating(0);
      setReviewText("");
      window.location.reload();
    } catch (error) {
      console.error("Failed to post review:", error);
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
    try {
      await deleteReview({ variables: { id: reviewId } });
      console.log("Review deleted successfully");
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete review:", error);
    }
  };

  if (movieLoading) {
    return (
      <div
        className="flex items-center justify-center h-screen"
        data-testid="movie-details-loading"
      >
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (movieError) {
    return (
      <div
        className="flex items-center justify-center h-screen"
        data-testid="movie-details-error"
      >
        <p>Error loading movie: {movieError.message}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold" data-testid="movie-details-title">
          Movie not found.
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Movie Title */}
      <Hero
        backgroundImage={movie.posterUrl}
        className="h-[50vh] flex items-end md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h1
            className="text-4xl md:text-6xl font-bold mb-4"
            data-testid="movie-details-title"
          >
            {movie.title}
          </h1>
        </div>
      </Hero>

      {/* Movie Details Section */}
      <Hero className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          {/* Movie Poster */}
          <img
            src={movie.posterUrl}
            alt={`${movie.title} Poster`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
            data-testid="movie-details-poster"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            {/* Description Heading */}
            <h2
              className="text-2xl font-semibold mb-4"
              data-testid="movie-details-description-heading"
            >
              Description
            </h2>
            {/* Plot */}
            <p className=" mb-6" data-testid="movie-details-plot">
              {movie.plot}
            </p>

            {/* IMDb Rating */}
            <div
              className="flex items-center mb-4"
              data-testid="movie-details-rating"
            >
              {/* TODO: changed here */}
              <Star className="w-5 h-5 text-yellow-500 mr-2" />{" "}
              <span className="text-gray-800">
                Critic rating: {movie.imdbRating}/10
              </span>
            </div>

            {/* Release Date */}
            <div
              className="flex items-center mb-4"
              data-testid="movie-details-release-date"
            >
              <Calendar className="w-5 h-5 mr-2" />
              <span>
                Release Date: {new Date(movie.releaseYear).toLocaleDateString()}
              </span>
            </div>

            {/* Duration */}
            <div
              className="flex items-center"
              data-testid="movie-details-duration"
            >
              <Clock className="w-5 h-5 mr-2" />
              <span>
                {movie.duration ? `${movie.duration} minutes` : "N/A"}
              </span>
            </div>

            {username ? (
              inWatchlist ? (
                <Button
                  onClick={handleRemoveFromWatchlist}
                  className="w-full mt-3 md:w-auto"
                >
                  <Minus className="mr-2 h-4 w-4" /> Remove from Watchlist
                </Button>
              ) : (
                <Button
                  onClick={handleAddToWatchlist}
                  className="w-full mt-3 md:w-auto"
                >
                  <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                </Button>
              )
            ) : (
              <div className="flex items-center my-4">
                <LogsIcon className="w-5 h-5 mr-2" />
                <span>
                  <Link className="text-blue-600" to="/login?t=login">
                    Sign in
                  </Link>{" "}
                  to add to your watchlist
                </span>
              </div>
            )}
          </div>
        </div>
      </Hero>

      {/* Reviews Section */}
      <div className="mt-12 p-3 max-w-[1100px] mx-auto">
        <h2
          className="text-2xl font-semibold mb-6"
          data-testid="movie-details-reviews-heading"
        >
          Reviews {reviewsData && `(${reviewsData.length})`}
        </h2>

        {/* Review Form for Logged-In Users */}
        {username ? (
          <Card className="mb-8" data-testid="movie-details-review-form">
            <CardHeader>
              <CardTitle className="text-xl">Write Review</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmitReview}
                className="space-y-4 flex flex-col"
              >
                {/* Rating Input */}
                <label htmlFor="rating">Rating</label>
                <input
                  name="rating"
                  type="number"
                  placeholder="Rating (1-10)"
                  className="border w-fit p-3 rounded-lg min-w-40"
                  min="1"
                  max="10"
                  value={rating || ""}
                  onChange={(e) => setRating(parseInt(e.target.value, 10))}
                  required
                  data-testid="movie-details-rating-input"
                />

                {/* Comment Textarea */}
                <label htmlFor="comment">Comment</label>
                <textarea
                  name="comment"
                  className="border rounded-lg p-4"
                  placeholder="Write your review here..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  data-testid="movie-details-review-textarea"
                />

                {/* Submit Review Button */}
                <button
                  type="submit"
                  className="border rounded-lg w-fit flex p-4 items-center hover:bg-gray-50"
                  data-testid="movie-details-submit-review"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Review
                </button>
              </form>
            </CardContent>
          </Card>
        ) : (
          /* Login Prompt for Guests */
          <p className="mb-4" data-testid="movie-details-login-prompt">
            Please{" "}
            <Link
              className="text-blue-500 font-bold hover:text-blue-600"
              to="/login?t=login"
            >
              sign in
            </Link>{" "}
            to write a review
          </p>
        )}

        {/* List of Reviews */}
        <div className="space-y-6" data-testid="movie-details-reviews-list">
          {reviewsLoading && <Loader2 />}
          {reviewsError && (
            <p className="text-red-500">Error loading reviews.</p>
          )}
          {reviewsData &&
            reviewsData.map((review) => (
              <Card
                key={review.id}
                data-testid="movie-details-review-card"
                className="relative"
              >
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    {/* Reviewer's Username */}
                    <span data-testid="movie-details-review-username">
                      {review.user.username}
                    </span>

                    {/* Review Rating */}
                    <span
                      className="text-yellow-500 flex items-center"
                      data-testid="movie-details-review-rating"
                    >
                      {/* TODO: check if fill-current is needed */}
                      <Star className="w-4 h-4 mr-1 fill-current" /> 
                      {review.rating}/10
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Review Text */}
                  <p data-testid="movie-details-review-text">{review.review}</p>
                  {/* Review Date */}
                </CardContent>
                <CardFooter className="justify-between">
                  <p
                    className="text-sm text-muted-foreground mt-2"
                    data-testid="movie-details-review-date"
                  >
                    {new Date(review.reviewDate).toLocaleDateString()}
                  </p>
                  {review.user.username === username && (
                    <Button
                      onClick={() => handleDeleteReview(review.id)}
                      size="icon"
                      className="h-8 w-8"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete review</span>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
                  {/* Review Rating */}
                  <span
                    className="text-yellow-500 flex items-center"
                    data-testid="movie-details-review-rating"
                  >
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    {review.rating}/10
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Review Text */}
                <p data-testid="movie-details-review-text">{review.review}</p>
                {/* Review Date */}
              </CardContent>
              <CardFooter>
                <p
                  className="text-sm text-muted-foreground mt-2"
                  data-testid="movie-details-review-date"
                >
                  {new Date(review.reviewDate).toLocaleDateString()}
                </p>
                {review.user.username === username && (
                  <Button
                    onClick={() => handleDeleteReview(review.id)}
                    size="icon"
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Delete review</span>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
