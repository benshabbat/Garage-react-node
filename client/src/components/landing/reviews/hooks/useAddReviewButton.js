import { useAuthStore } from "../../../../stores/authStore";
import { useHeaderUIStore, useReviewsUIStore } from "../../../../stores/uiStores";

/** Reviews need an account: logged-in visitors open the review form, others the login modal. */
export function useAddReviewButton() {
  const isLoggedIn = useAuthStore((s) => Boolean(s.user));
  const toggleAddReview = useReviewsUIStore((s) => s.toggleAddReview);
  const toggleLogin = useHeaderUIStore((s) => s.toggleLogin);

  return {
    onClick: isLoggedIn ? toggleAddReview : toggleLogin,
    label: isLoggedIn ? "Share Your Experience" : "Log in to share your experience",
  };
}
