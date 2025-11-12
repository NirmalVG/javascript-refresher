import { addBook } from "./bookModule"
import { displayBookDetails } from "./displayModule"

// Class Example
class shoppingCart {
  constructor() {
    this.cartItems = []
    this.totalPrice = 0
  }

  // Function default value example
  addSingleItem(item, price = 0) {
    this.cartItems.push({ item, price })
    this.totalPrice += price
  }

  addMultipleItems(items) {
    // Spread operator example
    this.cartItems.push(...items)
    this.totalPrice += items.reduce((acc, item) => acc + item.price, 0)
  }

  removeItem(item) {
    const itemToRemove = this.cartItems.find(
      (cartItem) => cartItem.item === item
    )
    this.cartItems = this.cartItems.filter((cartItem) => cartItem.item !== item)
    this.totalPrice -= itemToRemove ? itemToRemove.price : 0
  }

  //This keyword example
  getTotalPriceWithDiscount(discount) {
    return this.totalPrice - discount
  }

  // Literals example
  printCartSummary() {
    console.log(`Number of items in the cart: ${this.cartItems.length}`)
    console.log(`Total price: $${this.totalPrice.toFixed(2)}`)
  }
}

// Object example
const cart = new shoppingCart()

cart.addSingleItem("Shirt")
cart.addSingleItem("Shoes", 49.99)

const itemsToAdd = [
  { item: "Hat", price: 15.99 },
  { item: "Socks", price: 5.99 },
]

cart.addMultipleItems(itemsToAdd)

// Arrow function example
const removeItemFunction = (item) => cart.removeItem(item)
removeItemFunction("Shirt")

const discount = 5
const totalPriceWithDiscount = cart.getTotalPriceWithDiscount(discount)
console.log("Total price with discount:", totalPriceWithDiscount)

cart.printCartSummary()

// Prototype example

shoppingCart.prototype.getCartItems = function () {
  return this.cartItems
}
console.log("Cart Items:", cart.getCartItems())

addBook("Javascript: The Good Parts", "Douglas Crockford", "Technology")
displayBookDetails("Mastering React.js")
