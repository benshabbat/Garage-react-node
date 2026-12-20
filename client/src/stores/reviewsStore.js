import { create } from "zustand";
import { reviewApi } from "../api/services/reviewApi.js";
import { createLoader } from "./storeUtils.js";

/** Reviews shown on the landing page — one shared list for every reviews component. */
export const useReviewsStore = create((set) => ({
  reviews: [],
  isLoading: false,
  isError: false,
  message: "",

  fetchReviews: createLoader(set)(reviewApi.getAll, "reviews"),
}));
