import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import { productsAPI } from '../services/api.js'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadCategories()
    loadProducts()
  }, [])

  const loadCategories = async () => {
    try {
      const data = await productsAPI.getCategories()
      console.log('Categories loaded:', data)
      setCategories(data)
    } catch (err) {
      console.error('Failed to load categories:', err)
    }
  }

  const loadProducts = async (filters = {}) => {
    try {
      setLoading(true)
      console.log('Loading products with filters:', filters)
      const data = await productsAPI.getAll(filters)
      console.log('Products received:', data)
      setProducts(data)
      setError(null)
    } catch (err) {
      console.error('Failed to load products:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (filters) => {
    console.log('Filters changed:', filters)
    loadProducts(filters)
  }

  if (loading && products.length === 0) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading products...</div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Our Collection</h1>
        <p style={styles.subtitle}>Discover our exquisite jewelry pieces</p>
      </div>
      
      <SearchFilter 
        onFilterChange={handleFilterChange} 
        categories={categories} 
      />
      
      {error && (
        <div style={styles.error}>
          Error: {error}
        </div>
      )}
      
      {loading ? (
        <div style={styles.loading}>Filtering products...</div>
      ) : products.length === 0 ? (
        <div style={styles.noResults}>
          <h3>No products found</h3>
          <p>Try adjusting your filters or search terms</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: '0 0 1rem 0'
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#666',
    margin: '0'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    padding: '1rem 0'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
    padding: '2rem'
  },
  error: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#e74c3c',
    padding: '1rem',
    backgroundColor: '#f8d7da',
    border: '1px solid #f5c6cb',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  noResults: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px'
  }
}
