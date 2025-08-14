function getElementsForPage(page, elementsPerPage, elementsArray) {
  const normalizedPage = getNormalizedPage(
    page,
    elementsPerPage,
    elementsArray.length
  );
  const startIndex = (normalizedPage - 1) * elementsPerPage;
  const endIndex = startIndex + elementsPerPage;
  return elementsArray.slice(startIndex, endIndex);
}

function getNormalizedPage(page, elementsPerPage, elementsAmount) {
  const maxPageNumber = getMaxPageNumber(elementsPerPage, elementsAmount);
  const currentPageNum = Number(page);

  if (isNaN(currentPageNum) || currentPageNum < 1) return 1;
  if (currentPageNum > maxPageNumber) return maxPageNumber;

  return currentPageNum;
}

function getMaxPageNumber(elementsPerPage, elementsAmount) {
  return Math.max(1, Math.ceil(elementsAmount / elementsPerPage));
}

export { getElementsForPage, getNormalizedPage, getMaxPageNumber };
