//Book object

const book = {
  title: "Mastering React.js",
  author: "Ketan and Pranali",
  genre: "Technology",
  pages: 290,
  rating: 4.5,
  publishYear: 2024,
  getSummary: function () {
    console.log(
      `Title: ${this.title}, Author: ${this.author}, Genre: ${this.genre}, Pages: ${this.pages}, Rating: ${this.rating}, Publish Year: ${this.publishYear}`
    )
  },
}

// Accessing Object Properties
console.log(book.title) // Output: Mastering React.js
console.log(book["author"]) // Output: Ketan and Pranali

//Methods to manipulate objects
const keys = Object.keys(book)
console.log(keys)
//Output: ["title", "author", "genre", "pages", "rating", "publishYear", "getSummary"]

const values = Object.values(book)
console.log(values)
// Output: ["MAstering React.js", "Ketan and Pranali", "Technology", 290, 4.5, 2024, [Function: getSummary]]

const entries = Object.entries(book)
console.log(entries)
// Output: [["title", "Mastering React.js"], ["author", "ketan and Pranali"], ["genre", "Technology"], ["pages", 290], ["rating", 4.5], ["publishYear", 2024], ["getSummary", [Function: getSummary]]]

const updatedBook = Object.assign({}, book, { rating: 4.7, pages: 320 })
console.log(updatedBook)
// Output: { title: "Mastering React.js", author: "Ketan and Pranali", genre: "Technology", pages: 320, rating: 4.7, publishYear: 2024, getSummary: [Function: getSummary]}

Object.freeze(book)
book.title = "New Title" // No effect, object is frozen
console.log(book.title) //Output: Mastering React.js

Object.seal(book)
book.pages = 300 // Allowed, object is sealed
book.publisher = "Tech publications" // No effect is sealed
console.log(book.pages) // Output: 300;

// Prototype example
const bookPrototype = {
  printDetails: function () {
    console.log(
      `${this.title} by ${this.author}, ${this.genre}, ${this.pages} pages.`
    )
  },
}

Object.setPrototypeOf(book, bookPrototype)
book.printDetails() // Output: Mastering React.js by Katen and Pranali, Technology, 300 pages

// Book array example
const books = ["Mastering React.js", "Javascript: The Good Parts", "Clean code"]

// Accessing Array Elements
console.log(books[0]) // Output: Mastering React.js
console.log(books[1]) // Output: Javascript: The Good Parts

// Array.Length
console.log(books.length) // Output: 3

// Array.push
books.push("Design Patterns", "Eloquent Javacript")
console.log(books.length) // Output: 5

// Array.pop()
const removedBook = books.pop()
console.log(removedBook) // Output: Elequent Javascript
console.log(books.length) // Output: 4

// Array.splice()
books.splice(1, 0, "The Pragmatic Programmer", "Head First Javascript")
console.log(books.length) // Output: 6

// Array.slice()
const selectedBooks = books.slice(1, 4)
console.log(selectedBooks.length) // Output: 3

// Array.forEach()
books.forEach((book) => {
  console.log(book)
})
// Output
// Mastering React.js
// The Pragmatic Programmer
// Head First Javascript
// Javascript: The Good Parts
// Clean Code
// Design Patters

const fetchData = new Promise((resolve, reject) => {
  //Simulating an asynchrounous operation with setTimeout
  setTimeout(() => {
    var data = [] // get the data from API
    if (data) {
      resolve(data)
    } else {
      reject(new Error("Failed to fetch data")) // Reject the promise with an error
    }
  }, 2000) // Simulating a 2-sec delay
})

fetchData
  .then((data) => {
    //Perform some operation on the data and return a new promise
    return process(data)
  })
  .then((result) => {
    // Handle the result of the previous promise
    console.log(result)
  })
  .catch((error) => {
    // Handle any errors that occured in the chain
  })
