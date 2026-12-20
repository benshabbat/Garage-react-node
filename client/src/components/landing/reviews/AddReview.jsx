import { useAddReviewButton } from "./hooks/useAddReviewButton";

export default function AddReview() {
  const { onClick, label } = useAddReviewButton();

  return (
    <div className="button-container">
      <button className="btn-add-review" onClick={onClick}>
        {label}
      </button>
    </div>
  );
}
