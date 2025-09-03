const { Product } = require('../../models/sequelize')
const ProductMongo = require('../../models/mongoose/product')

module.exports = {
  create: async (req, res) => {
    try {
      const product = await Product.create(req.body)
      res.json(product)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  },

  findAll: async (req, res) => {
    try {
      const products = await Product.findAll()
      res.json(products)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  },

  findOne: async (req, res) => {
    try {
      const product = await Product.findByPk(req.params.id)
      if (!product) {
        return res.status(404).json({ error: 'Product not found' })
      }
      res.json(product)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  },

  update: async (req, res) => {
    try {
      const [updated] = await Product.update(req.body, {
        where: { id: req.params.id }
      })
      if (updated) {
        const updatedProduct = await Product.findByPk(req.params.id)
        return res.json(updatedProduct)
      }
      throw new Error('Product not found')
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  },

  delete: async (req, res) => {
    try {
      const deleted = await Product.destroy({
        where: { id: req.params.id }
      })
      if (deleted) {
        return res.json({ message: 'Product deleted' })
      }
      throw new Error('Product not found')
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
}
