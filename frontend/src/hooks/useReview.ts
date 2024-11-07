import { gql, useMutation } from "@apollo/client";

const POST_REVIEW = gql`
  mutation AddReview(
    $rating: Int!
    $review: String!
    $username: String!
    $movieId: Int!
  ) {
    addReview(
      data: {
        rating: $rating
        review: $review
        username: $username
        movieId: $movieId
      }
    ) {
      id
      review
      rating
      username
    }
  }
`;

export interface PostReviewData {
  movieId: number;
  review: string;
  rating: number;
  username: string;
}

interface ReviewResponseData {
  id: number;
  review: string;
  rating: number;
  username: string;
}

export const useReview = () => {
  const [addReview, { data, loading, error }] = useMutation<
    { addReview: ReviewResponseData },
    PostReviewData
  >(POST_REVIEW);

  return {
    addReview,
    review: data?.addReview || null,
    loading,
    error,
  };
};
