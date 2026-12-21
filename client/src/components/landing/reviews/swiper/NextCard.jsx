import { useReviewsCarousel } from "../hooks/useReviewsCarousel";

export default function NextCard() {
  const { nextCard } = useReviewsCarousel();
  return (
    <button onClick={nextCard} className="nav-button next-button" aria-label="Next review">
      ❯
    </button>
  );
}
