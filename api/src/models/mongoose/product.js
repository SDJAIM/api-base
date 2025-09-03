module.exports = (mongoose) => {
  const schema = mongoose.Schema(
    {
      name: {
        type: String,
        required: [true, 'Por favor, rellena el campo "Nombre".'],
        trim: true
      },
      description: {
        type: String,
        trim: true
      },
      price: {
        type: Number,
        required: [true, 'Por favor, rellena el campo "Precio".'],
        min: [0, 'El precio no puede ser negativo']
      },
      deletedAt: Date
    },
    { timestamps: true }
  )

  const Product = mongoose.model('Product', schema, 'products')
  return Product
}
