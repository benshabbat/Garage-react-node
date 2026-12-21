import { useEffect } from "react";
import { useReviewsUIStore } from "../../../../stores/uiStores";

const THANKS_DURATION_MS = 7000;

/** The "thank you" banner shown after submitting a review; hides itself after a few seconds. */
export function useThanksBanner() {
  const showThanks = useReviewsUIStore((s) => s.showThanks);
  const setShowThanks = useReviewsUIStore((s) => s.setShowThanks);

  useEffect(() => {
    if (!showThanks) return;
    const id = setTimeout(() => setShowThanks(false), THANKS_DURATION_MS);
    return () => clearTimeout(id);
  }, [showThanks, setShowThanks]);

  return { showThanks, setShowThanks };
}
