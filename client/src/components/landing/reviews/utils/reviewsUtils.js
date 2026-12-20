/**
 * Get currently visible cards based on index and number of cards to show
 * @param {Array} children - All card children
 * @param {number} currentIndex - Current starting index
 * @param {number} numCardsPreview - Number of cards to display
 * @param {number} totalCards - Total number of cards
 * @returns {Array} Visible cards
 */
export const getVisibleCards = (children, currentIndex, numCardsPreview, totalCards) => {
  if (!Array.isArray(children)) {
    return children;
  }
  const endIndex = Math.min(currentIndex + numCardsPreview, totalCards);
  return children.slice(currentIndex, endIndex);
};

/**
 * Calculate number of pagination pages
 * @param {number} totalCards - Total number of cards
 * @param {number} numCardsPreview - Number of cards per page
 * @returns {number} Number of pages
 */
export const calculateNumberOfPages = (totalCards, numCardsPreview) =>
  numCardsPreview ? Math.ceil(totalCards / numCardsPreview) : 0;
