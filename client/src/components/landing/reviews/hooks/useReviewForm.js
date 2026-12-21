import { useState } from "react";
import { reviewApi } from "../../../../api/services/reviewApi";
import { useReviewsStore } from "../../../../stores/reviewsStore";
import { useReviewsUIStore } from "../../../../stores/uiStores";
import { useUserStore } from "../../../../stores/userStore";
import { extractErrorMessage } from "../../../../utils/handlerUtils";

export const REVIEW_MAX_LENGTH = 80;
const DEFAULT_STARS = 5;

/**
 * State and submit logic for the "add review" modal.
 * The review is posted under the logged-in user's name (the API sets it).
 */
export function useReviewForm() {
  const isOpen = useReviewsUIStore((s) => s.addReviewOpen);
  const toggle = useReviewsUIStore((s) => s.toggleAddReview);
  const setShowThanks = useReviewsUIStore((s) => s.setShowThanks);
  const fetchReviews = useReviewsStore((s) => s.fetchReviews);
  const username = useUserStore((s) => s.user?.username);

  const [stars, setStars] = useState(DEFAULT_STARS);
  const [description, setDescription] = useState("");
  const [submitError, setSubmitError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDescriptionChange = (e) => setDescription(e.target.value);

  const addReview = async (e) => {
    e.preventDefault();
    const text = description.trim();
    if (!text) {
      setSubmitError("Description is required.");
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await reviewApi.create({ description: text, stars });
      toggle();
      setDescription("");
      setStars(DEFAULT_STARS);
      setShowThanks(true);
      fetchReviews();
    } catch (err) {
      setSubmitError(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isOpen,
    close: toggle,
    username,
    stars,
    setStars,
    description,
    handleDescriptionChange,
    remaining: REVIEW_MAX_LENGTH - description.length,
    addReview,
    submitError,
    isSubmitting,
  };
}
