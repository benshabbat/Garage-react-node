import SwiperReviews from "./SwiperReviews";
import AddReview from "./AddReview";
import Submitted from "../../Submitted";
import { useThanksBanner } from "./hooks/useThanksBanner";

export default function ViewReviews() {
  const { showThanks, setShowThanks } = useThanksBanner();

  if (showThanks) {
    return (
      <Submitted
        setIsSubmitted={setShowThanks}
        review={true}
        name={"review"}
        text={"Thank you for your review!"}
      />
    );
  }

  return (
    <div id="reviews">
      <h1 className="reviews-header">Reviews</h1>
      <SwiperReviews />
      <AddReview />
    </div>
  );
}
