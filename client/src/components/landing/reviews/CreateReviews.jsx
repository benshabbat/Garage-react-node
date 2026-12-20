import { OpenModal } from "../../index";
import StarRating from "./starRating/StarRating";
import { useReviewForm, REVIEW_MAX_LENGTH } from "./hooks/useReviewForm";

const CreateReviews = () => {
  const {
    isOpen,
    close,
    username,
    stars,
    setStars,
    description,
    handleDescriptionChange,
    remaining,
    addReview,
    submitError,
    isSubmitting,
  } = useReviewForm();

  return (
    <OpenModal
      comp={
        <form className="form" onSubmit={addReview}>
          <button type="button" onClick={close} className="form-close" aria-label="Close form">
            X
          </button>
          <h1>Garage review</h1>
          {username && <p>Posting as {username}</p>}
          <label className="form-label">
            <StarRating defaultRating={stars} onRatingChange={setStars} />
          </label>
          <label className="form-label">
            <span>Description </span>
            <textarea
              autoFocus
              value={description}
              onChange={handleDescriptionChange}
              maxLength={REVIEW_MAX_LENGTH}
              title="Description"
              rows={8}
              placeholder={`Write your review (max ${REVIEW_MAX_LENGTH} chars)`}
            />
            <output className="num" aria-live="polite" aria-label="Characters remaining">
              {remaining}
            </output>
          </label>
          {submitError && <p className="error">{submitError}</p>}
          <button className="form-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Add Review"}
          </button>
        </form>
      }
      isOpen={isOpen}
      onClose={close}
      dialogTitle="Garage review"
    />
  );
};

export default CreateReviews;
