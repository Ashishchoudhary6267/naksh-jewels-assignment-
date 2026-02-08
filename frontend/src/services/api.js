const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

// Products API
export const productsAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams()
    
    if (filters.category) params.append('category', filters.category)
    if (filters.search) params.append('search', filters.search)
    if (filters.minPrice && filters.minPrice !== '') params.append('minPrice', filters.minPrice)
    if (filters.maxPrice && filters.maxPrice !== '') params.append('maxPrice', filters.maxPrice)
    
    const url = `${API_BASE_URL}/api/products${params.toString() ? '?' + params.toString() : ''}`
    console.log('Fetching URL:', url) // Debug log
    const response = await fetch(url)
    if (!response.ok) throw new Error('Failed to fetch products')
    return response.json()
  },
  
  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`)
    if (!response.ok) throw new Error('Failed to fetch product')
    return response.json()
  },
  
  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/api/products/categories`)
    if (!response.ok) throw new Error('Failed to fetch categories')
    return response.json()
  }
}

// Cart API
export const cartAPI = {
  get: async () => {
    const response = await fetch(`${API_BASE_URL}/api/cart`)
    if (!response.ok) throw new Error('Failed to fetch cart')
    return response.json()
  },
  
  add: async (productId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/api/cart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ productId, quantity })
    })
    if (!response.ok) throw new Error('Failed to add to cart')
    return response.json()
  },
  
  remove: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/api/cart/${productId}`, {
      method: 'DELETE'
    })
    if (!response.ok) throw new Error('Failed to remove from cart')
    return response.json()
  },
  
  updateQuantity: async (productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/api/cart/${productId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ quantity })
    })
    if (!response.ok) throw new Error('Failed to update cart')
    return response.json()
  }
}
