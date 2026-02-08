import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { productsAPI } from '../services/api.js'

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, loading } = useCart()
  const [products, setProducts] = useState({})
  const [productsLoading, setProductsLoading] = useState(true)

  // Load product details for cart items
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productData = await productsAPI.getAll()
        const productMap = {}
        productData.forEach(product => {
          productMap[product.id] = product
        })
        setProducts(productMap)
      } catch (error) {
        console.error('Failed to load products:', error)
      } finally {
        setProductsLoading(false)
      }
    }
    loadProducts()
  }, [])

  const handleRemoveItem = async (productId) => {
    try {
      await removeFromCart(productId)
    } catch (error) {
      console.error('Failed to remove item:', error)
    }
  }

  const handleUpdateQuantity = async (productId, quantity) => {
    try {
      await updateQuantity(productId, quantity)
    } catch (error) {
      console.error('Failed to update quantity:', error)
    }
  }

  const totalPrice = cartItems.reduce((total, item) => {
    const product = products[item.productId]
    if (!product) return total
    return total + (product.price * item.quantity)
  }, 0)

  if (productsLoading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading cart...</div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Shopping Cart</h1>
        <p style={styles.subtitle}>{cartItems.length} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <h3>Your cart is empty</h3>
          <p>Add some beautiful jewelry to get started!</p>
        </div>
      ) : (
        <div style={styles.cartContent}>
          <div style={styles.itemsList}>
            {cartItems.map(item => {
              const product = products[item.productId]
              if (!product) return null
              
              return (
                <div key={item.productId} style={styles.cartItem}>
                  <div style={styles.itemInfo}>
                    <h4 style={styles.itemName}>{product.name}</h4>
                    <p style={styles.itemPrice}>${product.price.toLocaleString()}</p>
                  </div>
                  <div style={styles.quantityControl}>
                    <div style={styles.quantitySelector}>
                      <button 
                        style={styles.quantityButton}
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                        disabled={loading || item.quantity <= 1}
                      >
                        -
                      </button>
                      <span style={styles.quantity}>{item.quantity}</span>
                      <button 
                        style={styles.quantityButton}
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                        disabled={loading}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      style={styles.removeButton}
                      onClick={() => handleRemoveItem(item.productId)}
                      disabled={loading}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          
          <div style={styles.summary}>
            <h3 style={styles.summaryTitle}>Order Summary</h3>
            <div style={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div style={styles.summaryTotal}>
              <span>Total:</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <button style={styles.checkoutButton}>
              Proceed to Checkout
            </button>
          </div>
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
    marginBottom: '2rem'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#666',
    margin: '0'
  },
  loading: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
    padding: '2rem'
  },
  emptyCart: {
    textAlign: 'center',
    padding: '4rem 2rem',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px'
  },
  cartContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 350px',
    gap: '2rem'
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  cartItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#fff'
  },
  itemInfo: {
    flex: 1
  },
  itemName: {
    margin: '0 0 0.5rem 0',
    fontSize: '1.1rem',
    fontWeight: '600',
    color: '#333'
  },
  itemPrice: {
    margin: '0',
    fontSize: '1rem',
    color: '#666'
  },
  quantityControl: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  quantitySelector: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  quantityButton: {
    width: '30px',
    height: '30px',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  quantity: {
    fontSize: '0.9rem',
    color: '#666',
    minWidth: '20px',
    textAlign: 'center'
  },
  removeButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer'
  },
  summary: {
    padding: '1.5rem',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
    backgroundColor: '#fff',
    height: 'fit-content'
  },
  summaryTitle: {
    margin: '0 0 1rem 0',
    fontSize: '1.3rem',
    fontWeight: '600',
    color: '#333'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem',
    fontSize: '1rem',
    color: '#666'
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #e0e0e0',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  checkoutButton: {
    width: '100%',
    padding: '1rem',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '1rem'
  }
}
