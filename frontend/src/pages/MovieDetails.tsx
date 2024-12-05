import ReviewCard from "@/components/cards/ReviewCard/ReviewCard";
import Hero from "@/components/layout/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useMovie } from "@/hooks/useMovie";
import { PostReviewData, useAddReview, useReviews } from "@/hooks/useReview";
import {
  useAddToWatchlist,
  useRemoveFromWatchlist,
  useWatchlist,
} from "@/hooks/useWatchlist";
import useIMDBStore from "@/lib/store/IMDBStore";
import {
  Calendar,
  Clock,
  Loader2,
  LogsIcon,
  Minus,
  Plus,
  Send,
  Star,
  Columns3,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import DiscoverPagination from "../components/discover/DiscoverPagination/DiscoverPagination";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

// Define Zod schema for review validation
const formSchema = z.object({
  rating: z
    .number()
    .min(1, { message: "Rating must be at least 1." })
    .max(10, { message: "Rating cannot exceed 10." }),
  comment: z
    .string()
    .max(500, { message: "Review cannot exceed 500 characters." }),
});

/**
 * Page for displaying movie details and reviews
 */
export default function MovieDetails() {
  const REVIEWS_PER_PAGE = 5;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: 1,
      comment: "",
    },
  });

  // Track hovered star index
  const [hovered, setHovered] = useState<number | null>(null);

  const { id } = useParams<{ id: string }>();
  const movieId = parseInt(id || "", 10);
  const {
    userInfo: { username },
  } = useIMDBStore();

  const { movie, loading: movieLoading, error: movieError } = useMovie(movieId);
  const [error, setError] = useState<string | null>(null);
  const [currentReviewPage, setCurrentReviewPage] = useState(1);

  const {
    data: reviewsData,
    totalReviews,
    loading: reviewsLoading,
    error: reviewsError,
    refetch: refetchReviews,
  } = useReviews(movieId, undefined, currentReviewPage, REVIEWS_PER_PAGE);

  const { movies: watchlistData, refetch: refetchWatchlist } = useWatchlist({
    movieId: movieId,
  });

  const { removeMovie } = useRemoveFromWatchlist(movieId);
  const { addMovie } = useAddToWatchlist(movieId);

  const [inWatchlist, setInWatchlist] = useState(false);

  useEffect(() => {
    setInWatchlist(watchlistData?.length > 0);
  }, [watchlistData]);

  useEffect(() => {
    if (username) {
      refetchWatchlist();
    }
  }, [refetchWatchlist, username]);

  const handleAddToWatchlist = async () => {
    if (movie != null) {
      try {
        await addMovie();

        setInWatchlist(true);
        setError(null);
      } catch {
        setError("Failed to add movie to watchlist");
      }
    }
  };

  const handleRemoveFromWatchlist = async () => {
    if (movie != null) {
      try {
        await removeMovie();
        setInWatchlist(false);
        setError(null);
      } catch {
        setError("Failed to remove movie from watchlist");
      }
    }
  };

  const { addReview } = useAddReview();

  const handleSubmitReview = async (values: z.infer<typeof formSchema>) => {
    const data: PostReviewData = {
      movieId,
      review: values.comment,
      rating: values.rating || 0,
    };

    try {
      await addReview({ variables: data });

      form.reset();
      refetchReviews();
      setError(null);
    } catch {
      setError("Failed to add review");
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
      {/* Error Message if any */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mx-auto mt-4 max-w-[600px] text-center">
          <strong className="font-bold">{error}</strong>
        </div>
      )}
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
            {/* Title Heading */}
            <h2
              className="text-2xl font-semibold mb-4"
              data-testid="movie-details-title"
            >
              {movie.title}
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
              <Star className="w-5 h-5 text-yellow-500 fill-current mr-2" />{" "}
              <span>Critic rating: {movie.imdbRating}/10</span>
            </div>

            {/* Release Date */}
            <div
              className="flex items-center mb-4"
              data-testid="movie-details-release-date"
            >
              <Calendar className="w-5 h-5 mr-2" />
              <span>
                Release Date:{" "}
                {new Date(movie.releaseYear)
                  .toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  })
                  .replace(/\//g, ".")}
              </span>
            </div>

            {/* Duration */}
            <div
              className="flex items-center mb-4"
              data-testid="movie-details-duration"
            >
              <Clock className="w-5 h-5 mr-2" />
              <span>
                {movie.duration ? `${movie.duration} minutes` : "N/A"}
              </span>
            </div>

            {/* Genres */}
            {movie.movieGenres.length > 0 && (
              <div
                className="flex items-center"
                data-testid="movie-details-genres"
              >
                <Columns3 className="w-5 h-5 mr-2" />
                <span>
                  {movie.movieGenres
                    .map((genre) => genre.genre.name)
                    .join(", ")}
                </span>
              </div>
            )}

            {/* Add to Watchlist Button */}
            {username ? (
              inWatchlist ? (
                <Button
                  onClick={handleRemoveFromWatchlist}
                  className="w-full mt-3 md:w-auto"
                  data-testid="movie-details-remove-watchlist"
                >
                  <Minus className="mr-2 h-4 w-4" /> Remove from Watchlist
                </Button>
              ) : (
                <Button
                  onClick={handleAddToWatchlist}
                  className="w-full mt-3 md:w-auto"
                  data-testid="movie-details-add-watchlist"
                >
                  <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                </Button>
              )
            ) : (
              <div className="flex items-center my-4">
                <LogsIcon className="w-5 h-5 mr-2" />
                <span>
                  <Link
                    className="text-blue-700 font-bold hover:text-blue-800 dark:text-blue-300"
                    to="/login?t=login"
                  >
                    Sign in
                  </Link>{" "}
                  to add to your watchlist
                </span>
              </div>
            )}
            {/* Actors */}
            {movie.movieActors.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Actors</h2>
                <ul className="list-disc list-inside">
                  {movie.movieActors.map((movieactor) => (
                    <li key={movieactor.actor.id}>
                      <Link
                        className="hover:underline text-blue-800"
                        to={`/actors/${movieactor.actor.id}`}
                      >
                        {movieactor.actor.fullname}
                      </Link>
                    </li>
                  ))}
                </ul>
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
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleSubmitReview)}
                  className="space-y-4 flex flex-col"
                >
                  {/* Rating Input */}
                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem data-testid="movie-details-rating-input">
                        <FormLabel htmlFor="rating">Rating</FormLabel>
                        <FormControl>
                          <div className="flex items-center space-x-1">
                            {[...Array(10)].map((_, index) => {
                              const starValue = index + 1;
                              const isFilled =
                                (hovered || field.value) >= starValue;

                              return (
                                <Star
                                  key={starValue}
                                  size={24}
                                  data-testid={`movie-details-review-star-${starValue}`}
                                  className={`cursor-pointer fill-current transition-all ${isFilled ? "text-yellow-500" : "text-gray-400"}`}
                                  onClick={() =>
                                    form.setValue("rating", starValue)
                                  } // Update the rating value on click
                                  onMouseEnter={() => setHovered(starValue)} // Highlight stars on hover
                                  onMouseLeave={() => setHovered(null)} // Reset hover on mouse leave
                                />
                              );
                            })}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Comment Textarea */}
                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel htmlFor="comment">Comment</FormLabel>
                        <FormControl>
                          <Textarea
                            id="comment"
                            placeholder="Write your review here..."
                            className="border rounded-lg p-4"
                            {...field}
                            data-testid="movie-details-review-textarea"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Submit Review Button */}
                  <Button
                    type="submit"
                    className="rounded-lg w-fit"
                    size="lg"
                    variant="outline"
                    data-testid="movie-details-submit-review"
                  >
                    <Send />
                    Submit Review
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          /* Login Prompt for Guests */
          <p className="mb-4" data-testid="movie-details-login-prompt">
            Please{" "}
            <Link
              className="text-blue-700 font-bold hover:text-blue-800 dark:text-blue-300"
              to="/login?t=login"
            >
              sign in
            </Link>{" "}
            to write a review
          </p>
        )}

        {/* List of Reviews */}
        <div data-testid="movie-details-reviews-list">
          {reviewsLoading && (
            <Loader2 data-testid="reviews-loading-indicator" />
          )}
          {reviewsError && (
            <p className="text-red-500" data-testid="reviews-error">
              Error loading reviews.
            </p>
          )}
          {reviewsData && (
            <ul className="space-y-6">
              {reviewsData.map((review) => (
                <li key={review.id}>
                  <ReviewCard
                    header="username"
                    review={review}
                    username={username}
                    refetch={refetchReviews}
                    resetPage={() => setCurrentReviewPage(1)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
        {totalReviews > 0 && (
          <div className="mt-5">
            <DiscoverPagination
              totalPages={Math.ceil(totalReviews / REVIEWS_PER_PAGE)}
              pageState={{ currentPage: currentReviewPage }}
              setPagination={{
                setPage: setCurrentReviewPage,
                nextPage: () => setCurrentReviewPage(currentReviewPage + 1),
                prevPage: () => setCurrentReviewPage(currentReviewPage - 1),
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
