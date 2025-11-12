import { getBookDetails } from "./bookModule.js"

function displayBookDetails(book) {
  if (book) {
    console.log(`Title: ${book.title}`)
    console.log(`Author: ${book.author}`)
  } else {
    console.log("Book not found.")
  }
}

export { displayBookDetails }
