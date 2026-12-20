import "./reviews.css";
import { CreateReviews } from "../../index";
import ViewReviews from "./ViewReviews";
import { useReviewsInit } from "./hooks/useReviewsInit";

const Reviews = () => {
  useReviewsInit();

  return (
    <>
      <ViewReviews />
      <CreateReviews />
    </>
  );
};

export default Reviews;
