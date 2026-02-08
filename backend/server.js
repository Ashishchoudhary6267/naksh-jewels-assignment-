const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Backend is running')
})

app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
