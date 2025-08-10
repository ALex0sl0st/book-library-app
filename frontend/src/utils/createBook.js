import { getRandomId } from "./getRandomId";

function createBook(
  title,
  author,
  isFavorite = false,
  addType = "manual",
  id = getRandomId()
) {
  return { title, author, isFavorite, addType, id };
}

export { createBook };
