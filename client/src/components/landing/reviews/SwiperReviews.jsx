import { Review } from "../../index";
import { useReviewsStore } from "../../../stores/reviewsStore";
import Swiper from "./swiper/Swiper";

export default function SwiperReviews() {
  const reviews = useReviewsStore((s) => s.reviews);

  return (
    <Swiper>
      {reviews.map((customer) => (
        <Review customer={customer} key={customer._id} />
      ))}
    </Swiper>
  );
}
