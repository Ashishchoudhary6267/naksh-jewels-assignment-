import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product = {} }) {
  const { addToCart, loading } = useCart()
  
  const defaultProduct = {
    id: 1,
    name: "Diamond Ring",
    price: 1299,
    image: "https://via.placeholder.com/300x300?text=Product"
  }
  
  const item = { ...defaultProduct, ...product }
  
  const handleAddToCart = async (e) => {
    e.preventDefault()
    try {
      await addToCart(item.id, 1)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    }
  }
  
  return (
    <Link to={`/product/${item.id}`} style={styles.cardLink}>
      <div style={styles.card}>
        <div style={styles.imageContainer}>
          <img 
            src={item.image} 
            alt={item.name} 
            style={styles.image}
          />
        </div>
        <div style={styles.content}>
          <h3 style={styles.name}>{item.name}</h3>
          <p style={styles.price}>${item.price.toLocaleString()}</p>
          <button 
            style={styles.button}
            onClick={handleAddToCart}
            disabled={loading}
          >
            {loading ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </Link>
  )
}

const styles = {
  cardLink: {
    textDecoration: 'none',
    color: 'inherit'
  },
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    overflow: 'hidden',
    backgroundColor: '#fff',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer'
  },
  imageContainer: {
    width: '100%',
    height: '200px',
    overflow: 'hidden',
    backgroundColor: '#f5f5f5'
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  content: {
    padding: '1rem'
  },
  name: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#333'
  },
  price: {
    margin: '0 0 1rem 0',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  button: {
    width: '100%',
    padding: '0.75rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  }
}
