import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { productsAPI } from '../services/api.js'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const { addToCart, loading: cartLoading } = useCart()

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    try {
      setLoading(true)
      const data = await productsAPI.getById(id)
      setProduct(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading product...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>
          <h3>Product not found</h3>
          <Link to="/" style={styles.backLink}>Back to Products</Link>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Back to Products</Link>
      
      <div style={styles.productDetail}>
        <div style={styles.imageSection}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={styles.mainImage}
          />
        </div>
        
        <div style={styles.infoSection}>
          <h1 style={styles.productName}>{product.name}</h1>
          <p style={styles.category}>
            Category: {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </p>
          <p style={styles.description}>{product.description}</p>
          <div style={styles.priceSection}>
            <span style={styles.price}>${product.price.toLocaleString()}</span>
          </div>
          
          <div style={styles.addToCartSection}>
            <div style={styles.quantitySelector}>
              <button 
                style={styles.quantityButton}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span style={styles.quantity}>{quantity}</span>
              <button 
                style={styles.quantityButton}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            
            <button 
              style={styles.addToCartButton}
              onClick={handleAddToCart}
              disabled={cartLoading}
            >
              {cartLoading ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
    padding: '4rem 2rem'
  },
  error: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px'
  },
  backLink: {
    display: 'inline-block',
    marginBottom: '2rem',
    color: '#3498db',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '0.5rem 0'
  },
  productDetail: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    border: '1px solid #e0e0e0'
  },
  imageSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  mainImage: {
    width: '100%',
    maxWidth: '400px',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '8px',
    border: '1px solid #e0e0e0'
  },
  infoSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  productName: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: '0'
  },
  category: {
    color: '#666',
    fontSize: '1rem',
    margin: '0'
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#555',
    margin: '1rem 0'
  },
  priceSection: {
    margin: '1rem 0'
  },
  price: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  addToCartSection: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    marginTop: '2rem'
  },
  quantitySelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  quantityButton: {
    width: '40px',
    height: '40px',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1.2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  quantity: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    minWidth: '40px',
    textAlign: 'center'
  },
  addToCartButton: {
    padding: '1rem 2rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }
}
