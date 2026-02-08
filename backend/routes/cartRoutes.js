const express = require('express')

const router = express.Router()

// In-memory cart storage (for demo purposes)
let cartItems = []

// GET cart items
router.get('/', (req, res) => {
  res.json(cartItems)
})

// POST add item to cart
router.post('/', (req, res) => {
  const { productId, quantity = 1 } = req.body
  
  if (!productId) {
    return res.status(400).json({ message: 'Product ID is required' })
  }
  
  // Check if item already exists in cart
  const existingItem = cartItems.find(item => item.productId === productId)
  
  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cartItems.push({ productId, quantity })
  }
  
  res.json({ message: 'Item added to cart', cartItems })
})

// DELETE remove item from cart
router.delete('/:productId', (req, res) => {
  const productId = parseInt(req.params.productId)
  cartItems = cartItems.filter(item => item.productId !== productId)
  res.json({ message: 'Item removed from cart', cartItems })
})

// UPDATE item quantity
router.put('/:productId', (req, res) => {
  const productId = parseInt(req.params.productId)
  const { quantity } = req.body
  
  const item = cartItems.find(item => item.productId === productId)
  
  if (!item) {
    return res.status(404).json({ message: 'Item not found in cart' })
  }
  
  if (quantity <= 0) {
    cartItems = cartItems.filter(item => item.productId !== productId)
  } else {
    item.quantity = quantity
  }
  
  res.json({ message: 'Cart updated', cartItems })
})

module.exports = router
