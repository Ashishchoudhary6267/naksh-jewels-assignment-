import { useState } from 'react'

export default function SearchFilter({ onFilterChange, categories }) {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: ''
  })

  const handleChange = (field, value) => {
    console.log(`SearchFilter - ${field} changed to:`, value)
    const newFilters = { ...filters, [field]: value }
    console.log('SearchFilter - New filters:', newFilters)
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = {
      search: '',
      category: '',
      minPrice: '',
      maxPrice: ''
    }
    setFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  return (
    <div style={styles.container}>
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          style={styles.searchInput}
        />
      </div>
      
      <div style={styles.filtersSection}>
        <select
          value={filters.category}
          onChange={(e) => handleChange('category', e.target.value)}
          style={styles.select}
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
        
        <input
          type="number"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={(e) => handleChange('minPrice', e.target.value)}
          style={styles.priceInput}
        />
        
        <input
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={(e) => handleChange('maxPrice', e.target.value)}
          style={styles.priceInput}
        />
        
        {/* Debug output */}
        <div style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          Debug: minPrice="{filters.minPrice}" maxPrice="{filters.maxPrice}"
        </div>
        
        <button
          onClick={clearFilters}
          style={styles.clearButton}
        >
          Clear
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    marginBottom: '2rem'
  },
  searchSection: {
    marginBottom: '1rem'
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  filtersSection: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    alignItems: 'center'
  },
  select: {
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.9rem',
    minWidth: '120px',
    outline: 'none'
  },
  priceInput: {
    width: '100px',
    padding: '0.5rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.9rem',
    outline: 'none'
  },
  clearButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#6c757d',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  }
}
