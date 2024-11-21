import { gql, useMutation } from "@apollo/client";
import useIMDBStore from "../lib/store/IMDBStore";

const POST_REVIEW = gql`
  mutation AddReview($rating: Int!, $review: String!, $movieId: Int!) {
    addReview(data: { rating: $rating, review: $review, movieId: $movieId }) {
      id
      review
      rating
      reviewDate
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
