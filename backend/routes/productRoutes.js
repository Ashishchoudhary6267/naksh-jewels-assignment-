const express = require('express')

const router = express.Router()

// Sample product data with categories
const products = [
  { id: 1, name: "Diamond Ring", price: 1299, category: "rings", image: "https://via.placeholder.com/300x300.png?text=Diamond+Ring", description: "Beautiful diamond ring" },
  { id: 2, name: "Gold Necklace", price: 899, category: "necklaces", image: "https://via.placeholder.com/300x300.png?text=Gold+Necklace", description: "Elegant gold necklace" },
  { id: 3, name: "Silver Earrings", price: 299, category: "earrings", image: "https://via.placeholder.com/300x300.png?text=Silver+Earrings", description: "Stunning silver earrings" },
  { id: 4, name: "Pearl Bracelet", price: 499, category: "bracelets", image: "https://via.placeholder.com/300x300.png?text=Pearl+Bracelet", description: "Classic pearl bracelet" },
  { id: 5, name: "Ruby Pendant", price: 799, category: "pendants", image: "https://via.placeholder.com/300x300.png?text=Ruby+Pendant", description: "Vibrant ruby pendant" },
  { id: 6, name: "Emerald Ring", price: 1599, category: "rings", image: "https://via.placeholder.com/300x300.png?text=Emerald+Ring", description: "Luxurious emerald ring" },
  { id: 7, name: "Sapphire Earrings", price: 699, category: "earrings", image: "https://via.placeholder.com/300x300.png?text=Sapphire+Earrings", description: "Elegant sapphire earrings" },
  { id: 8, name: "Platinum Chain", price: 1299, category: "necklaces", image: "https://via.placeholder.com/300x300.png?text=Platinum+Chain", description: "Premium platinum chain" },
  { id: 9, name: "Diamond Tennis Bracelet", price: 2499, category: "bracelets", image: "https://via.placeholder.com/300x300.png?text=Diamond+Bracelet", description: "Luxury diamond tennis bracelet" }
]

// GET all products with optional filtering
router.get('/', (req, res) => {
  const { category, search, minPrice, maxPrice } = req.query
  console.log('Filtering request:', { category, search, minPrice, maxPrice })
  
  let filteredProducts = [...products]
  console.log('Initial products count:', filteredProducts.length)

  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category)
    console.log('After category filter:', filteredProducts.length)
  }

  // Filter by search term
  if (search) {
    const searchTerm = search.toLowerCase()
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchTerm) || 
      p.description.toLowerCase().includes(searchTerm)
    )
    console.log('After search filter:', filteredProducts.length)
  }

  // Filter by price range
  if (minPrice) {
    const minPriceNum = parseInt(minPrice)
    console.log('Applying minPrice filter:', minPriceNum)
    filteredProducts = filteredProducts.filter(p => p.price >= minPriceNum)
    console.log('After minPrice filter:', filteredProducts.length)
  }
  if (maxPrice) {
    const maxPriceNum = parseInt(maxPrice)
    console.log('Applying maxPrice filter:', maxPriceNum)
    filteredProducts = filteredProducts.filter(p => p.price <= maxPriceNum)
    console.log('After maxPrice filter:', filteredProducts.length)
  }

  console.log('Final result count:', filteredProducts.length)
  res.json(filteredProducts)
})

// GET all categories
router.get('/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))]
  res.json(categories)
})

// GET single product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id))
  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }
  res.json(product)
})

module.exports = router
