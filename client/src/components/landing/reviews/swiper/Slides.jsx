import { useReviewsCarousel } from "../hooks/useReviewsCarousel";

export default function Slides({ children }) {
  const { getVisibleCards } = useReviewsCarousel();
  return <div className="swiper-slides">{getVisibleCards(children)}</div>;
}
