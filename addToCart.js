Hoisting

function addToCart(item, price) {
  console.log("Item added:", item)
  console.log("Price:", price)

  // .. cart logic
}

function addToCart(item, price) {
  // Scope
  if (price < 20) {
    var discount = 2 // discount variable is accessible whithin this if block
    console.log("Applying discount:", discount)
    // .. cart logic
  }
  console.log("Total:", price - discount) // Output: Total: NaN
}

function addToCart(item, price) {
  //Closure
  var cartItems = [] // cartItems array is accessible within this function

  function addItemsToCart() {
    cartItems.push(item)
    console.log("Cart items:", cartItems)
  }

  addItemsToCart()
}

addToCart("Shirt", 25.99) //Output: Cart items: ["Shirt"]
addToCart("Shoes", 49.99) //Output: Cart items: ["Shoes"]

//Currying
function addToCart(item) {
  return function (price) {
    console.log("Item added:", item)
    console.log("Price:", price)
    // ... cart logic
  }
}

const addToCartShirt = addToCart("Shirt")
addToCartShirt(25.99) //Output: Item added; Shirt, Price: 25.99

const addToCartShoes = addToCart("Shoes")
addToCartShirt(49.99) //Output: Item added; Shoes, Price: 49.99
