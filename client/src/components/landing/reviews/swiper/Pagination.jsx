import { useReviewsCarousel } from "../hooks/useReviewsCarousel";

export default function Pagination() {
  const { currentPage, goToPage, numberOfPages } = useReviewsCarousel();

  return (
    <div className="pagination">
      {Array.from({ length: numberOfPages }, (_, index) => (
        <button
          key={index}
          className={`dot ${currentPage === index ? "active" : ""}`}
          onClick={() => goToPage(index)}
          aria-label={`Reviews page ${index + 1}`}
        />
      ))}
    </div>
  );
}
