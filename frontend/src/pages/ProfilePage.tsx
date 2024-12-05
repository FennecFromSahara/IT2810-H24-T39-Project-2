import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserStatistics } from "@/hooks/useStatistics";
import useIMDBStore from "@/lib/store/IMDBStore";
import { Loader2 } from "lucide-react";
import { useReviews } from "@/hooks/useReview";
import { Link } from "react-router-dom";
import ReviewCard from "@/components/cards/ReviewCard/ReviewCard";
import { useEffect, useState } from "react";
import DiscoverPagination from "@/components/discover/DiscoverPagination/DiscoverPagination";

/**
 * Profile page with user statistics and reviews
 */
export default function ProfilePage() {
  const REVIEWS_PER_PAGE = 5;

  const { userInfo } = useIMDBStore();
  const [reviewsPage, setReviewsPage] = useState(1);

  const {
    data: statsData,
    loading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useUserStatistics(userInfo.username);
  const {
    data: reviewsData,
    loading: reviewsLoading,
    error: reviewsError,
    refetch: refetchReviews,
    totalReviews,
  } = useReviews(undefined, userInfo.username, reviewsPage, REVIEWS_PER_PAGE);

  useEffect(() => {
    if (userInfo.token) {
      refetchStats();
      refetchReviews();
    }
  }, [userInfo.token, refetchStats, refetchReviews]);

  useEffect(() => {
    if (userInfo.token) {
      refetchStats();
    }
  }, [reviewsData, refetchStats, userInfo.token]);

  if (!userInfo.token) {
    return (
      <div
        className="flex flex-col items-center justify-center mt-20"
        data-testid="sign-in-prompt"
      >
        <h1 className="text-4xl text-center m-10 mx-auto">Profile</h1>
        <div className="flex-1 text-center">
          Please{" "}
          <Link className="text-blue-500" to={"/login?t=login"}>
            sign in
          </Link>{" "}
          to view your profile with statistics and reviews
        </div>
      </div>
    );
  }
  return (
    <div className="container mx-auto px-4 py-8" data-testid="profile-page">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card data-testid="user-info-card">
          <CardHeader>
            <CardTitle>User</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center space-x-4">
            <div data-testid="profile-username">
              <h2 className="text-2xl font-bold">{userInfo.username}</h2>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="statistics-card">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {statsData && (
              <>
                <div data-testid="stats-reviews">
                  <div className="flex justify-between mb-1">
                    <span>Reviews</span>
                    <span>{statsData.totalReviews}</span>
                  </div>
                </div>
                <div data-testid="stats-average-rating">
                  <div className="flex justify-between mb-1">
                    <span>Average rating</span>
                    <span>
                      {statsData.averageRating
                        ? statsData.averageRating.toFixed(2)
                        : 0}
                    </span>
                  </div>
                </div>

                <div data-testid="stats-watchlist-count">
                  <div className="flex justify-between mb-1">
                    <span>Movies in watchlist</span>
                    <span>
                      {statsData.watchlistCount ? statsData.watchlistCount : 0}
                    </span>
                  </div>
                </div>
              </>
            )}
            {statsLoading && <Loader2 data-testid="stats-loading" />}
            {statsError && (
              <p data-testid="stats-error">Error loading statistics</p>
            )}
          </CardContent>
        </Card>

        <div className="md:col-span-2" data-testid="reviews-section">
          <h2 className="text-2xl font-semibold mb-6">
            Your reviews {reviewsData && `(${reviewsData.length})`}
          </h2>
          {reviewsLoading && <Loader2 data-testid="reviews-loading" />}
          {reviewsError && (
            <p className="text-red-500" data-testid="reviews-error">
              Error loading reviews
            </p>
          )}
          {reviewsData && (
            <>
              <ul className="space-y-6" data-testid="reviews-list">
                {reviewsData.map((review) => (
                  <li key={review.id}>
                    <ReviewCard
                      header="title"
                      review={review}
                      username={userInfo.username}
                      refetch={refetchReviews}
                      resetPage={() => setReviewsPage(1)}
                    />
                  </li>
                ))}
              </ul>
              {totalReviews > 0 && (
                <div className="mt-5">
                  <DiscoverPagination
                    pageState={{ currentPage: reviewsPage }}
                    setPagination={{
                      prevPage: () => setReviewsPage(reviewsPage - 1),
                      nextPage: () => setReviewsPage(reviewsPage + 1),
                      setPage: (page: number) => setReviewsPage(page),
                    }}
                    totalPages={Math.ceil(totalReviews / REVIEWS_PER_PAGE)}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
