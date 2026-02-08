import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { getCartCount } = useCart()
  const cartCount = getCartCount()

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <Link to="/" style={styles.logoLink}>Naksh Jewels</Link>
        </div>
        <nav style={styles.nav}>
          <Link to="/" style={styles.navLink}>Products</Link>
          <Link to="/cart" style={styles.navLink}>
            Cart {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  )
}

const styles = {
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  logoLink: {
    textDecoration: 'none',
    color: '#333'
  },
  nav: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center'
  },
  navLink: {
    textDecoration: 'none',
    color: '#666',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'all 0.2s',
    position: 'relative'
  },
  cartBadge: {
    backgroundColor: '#e74c3c',
    color: 'white',
    borderRadius: '50%',
    padding: '0.2rem 0.5rem',
    fontSize: '0.75rem',
    marginLeft: '0.5rem',
    minWidth: '20px',
    textAlign: 'center'
  }
}
