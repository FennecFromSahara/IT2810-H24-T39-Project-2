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
      <div className="flex flex-col items-center justify-center mt-20">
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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center space-x-4">
            <div>
              <h2 className="text-2xl font-bold">{userInfo.username}</h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {statsData && (
              <>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Reviews</span>
                    <span>{statsData.totalReviews}</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Average rating</span>
                    <span>
                      {statsData.averageRating
                        ? statsData.averageRating.toFixed(2)
                        : 0}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span>Movies in watchlist</span>
                    <span>
                      {statsData.watchlistCount ? statsData.watchlistCount : 0}
                    </span>
                  </div>
                </div>
              </>
            )}
            {statsLoading && <Loader2></Loader2>}
            {statsError && <p>Error loading statistics</p>}
          </CardContent>
        </Card>

        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">
            Your reviews {reviewsData && `(${reviewsData.length})`}
          </h2>
          {reviewsLoading && <Loader2 />}
          {reviewsError && (
            <p className="text-red-500">Error loading reviews</p>
          )}
          {reviewsData && (
            <>
              <ul className="space-y-6">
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
