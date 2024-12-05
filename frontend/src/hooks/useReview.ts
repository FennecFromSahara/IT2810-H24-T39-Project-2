import { gql, useMutation } from "@apollo/client";
import useIMDBStore from "../lib/store/IMDBStore";
import { useQuery } from "@apollo/client";
import { Review } from "@/lib/types";

const POST_REVIEW = gql`
  mutation AddReview($rating: Int!, $review: String!, $movieId: Int!) {
    addReview(data: { rating: $rating, review: $review, movieId: $movieId }) {
      id
      review
      rating
      reviewDate
      user {
        username
      }
      movie {
        title
        id
      }
    }
  }
`;

const DELETE_REVIEW = gql`
  mutation DeleteReview($id: Int!) {
    deleteReview(id: $id)
  }
`;

export interface PostReviewData {
  movieId: number;
  review: string;
  rating: number;
}

interface ReviewResponseData {
  id: number;
  review: string;
  rating: number;
  user: {
    username: string;
  };
  movie: {
    title: string;
    id: number;
  };
  reviewDate: string;
}

interface PostDeleteReviewData {
  id: number;
}

const GET_REVIEWS = gql`
  query GetReviews($movieId: Int, $username: String, $limit: Int, $page: Int) {
    reviews(
      movieId: $movieId
      username: $username
      limit: $limit
      page: $page
    ) {
      totalReviews
      reviews {
        id
        review
        rating
        reviewDate
        user {
          username
        }
        movie {
          title
          id
        }
      }
    }
  }
`;

interface GetReviewsData {
  reviews: {
    reviews: Review[];
    totalReviews: number;
  };
}

interface GetReviewsVars {
  movieId?: number;
  username?: string;
  limit?: number;
  page?: number;
}

/**
 * Hook to fetch reviews.
 * @param movieId The id of the movie to fetch reviews for.
 * @param username The username of the user to fetch reviews for.
 * @param page The page number.
 * @param limit Reviews per page.
 * @returns The reviews data, loading state, any error encountered and a refetch function.
 */
export const useReviews = (
  movieId?: number,
  username?: string,
  page?: number,
  limit?: number,
) => {
  const { data, loading, error, refetch } = useQuery<
    GetReviewsData,
    GetReviewsVars
  >(GET_REVIEWS, {
    variables: { movieId, username, page, limit },
    skip: !username && !movieId,
  });

  return {
    data: data?.reviews.reviews || [],
    totalReviews: data?.reviews.totalReviews || 0,
    loading,
    error,
    refetch,
  };
};

/**
 * Hook to add a review.
 * @returns The addReview mutation function, the review data, loading state and any error encountered.
 */
export const useAddReview = () => {
  const { userInfo } = useIMDBStore();

  const [addReview, { data, loading, error }] = useMutation<
    { addReview: ReviewResponseData },
    PostReviewData
  >(POST_REVIEW, {
    context: {
      headers: {
        Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
      },
    },
  });

  return {
    addReview,
    review: data?.addReview || null,
    loading,
    error,
  };
};

/**
 * Hook to delete a review.
 * @returns The deleteReview mutation function, the data, loading state and any error encountered.
 */
export const useDeleteReview = () => {
  const { userInfo } = useIMDBStore();

  const [deleteReviewMutation, { data, loading, error }] = useMutation<
    { deleteReview: boolean },
    PostDeleteReviewData
  >(DELETE_REVIEW, {
    context: {
      headers: {
        Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
      },
    },
  });

  return {
    deleteReview: deleteReviewMutation,
    data,
    loading,
    error,
  };
};
