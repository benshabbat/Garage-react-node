import { useReviewsStore } from "../../../../stores/reviewsStore";
import { useReviewsUIStore } from "../../../../stores/uiStores";
import useCardsDisplay from "../swiper/hooks/useCardsDisplay";
import { getVisibleCards, calculateNumberOfPages } from "../utils/reviewsUtils";

/**
 * Carousel state shared by Slides, the prev/next buttons and the pagination dots.
 * The current index lives in the reviews UI store, so every component sees the same page.
 */
export function useReviewsCarousel() {
  const totalCards = useReviewsStore((s) => s.reviews.length);
  const storedIndex = useReviewsUIStore((s) => s.carouselIndex);
  const setIndex = useReviewsUIStore((s) => s.setCarouselIndex);
  const numCardsPreview = useCardsDisplay();

  const lastPageStart = totalCards
    ? Math.floor((totalCards - 1) / numCardsPreview) * numCardsPreview
    : 0;
  // A resize can leave the stored index past the last page
  const currentIndex = Math.min(storedIndex, lastPageStart);

  const nextCard = () =>
    setIndex(currentIndex >= lastPageStart ? 0 : currentIndex + numCardsPreview);
  const prevCard = () =>
    setIndex(currentIndex <= 0 ? lastPageStart : Math.max(0, currentIndex - numCardsPreview));
  const goToPage = (page) => setIndex(page * numCardsPreview);

  return {
    nextCard,
    prevCard,
    goToPage,
    currentPage: Math.floor(currentIndex / numCardsPreview),
    numberOfPages: calculateNumberOfPages(totalCards, numCardsPreview),
    getVisibleCards: (children) =>
      getVisibleCards(children, currentIndex, numCardsPreview, totalCards),
  };
}
