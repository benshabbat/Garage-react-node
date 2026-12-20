import { useReviewsCarousel } from "../hooks/useReviewsCarousel";

export default function PrevCard() {
  const { prevCard } = useReviewsCarousel();
  return (
    <button onClick={prevCard} className="nav-button prev-button" aria-label="Previous review">
      ❮
    </button>
  );
}
