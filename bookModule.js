const books = []

function addBook(title, author, genre) {
  const book = { title, author, genre, borrowed: false }
  books.push(book)
}

export { addBook }
