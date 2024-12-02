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

export const useReview = () => {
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

  const [deleteReviewMutation] = useMutation<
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
    addReview,
    review: data?.addReview || null,
    loading,
    error,
    deleteReview: deleteReviewMutation,
  };
};

const GET_REVIEWS = gql`
  query GetReviews($movieId: Int, $username: String) {
    reviews(movieId: $movieId, username: $username) {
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

interface GetReviewsData {
  reviews: Review[];
}

interface GetReviewsVars {
  movieId?: number;
  username?: string;
}

export const useReviews = (movieId?: number, username?: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetReviewsData,
    GetReviewsVars
  >(GET_REVIEWS, {
    variables: { movieId, username },
    skip: !username && !movieId,
  });

  return {
    data: data?.reviews,
    loading,
    error,
    refetch,
  };
};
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
