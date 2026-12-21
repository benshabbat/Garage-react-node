import { useEffect } from "react";
import { useReviewsStore } from "../../../../stores/reviewsStore";

/** Loads the reviews once when the reviews section mounts. */
export function useReviewsInit() {
  const fetchReviews = useReviewsStore((s) => s.fetchReviews);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);
}
