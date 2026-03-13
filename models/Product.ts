import { Schema, model, models } from 'mongoose';

const productSchema = new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  sku: { type: String, required: true, unique: true, index: true },
  category: { type: String, required: true, index: true },
  brand: { type: String, required: true, index: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  description: { type: String, required: true },
  shortDescription: { type: String, required: true },
  images: [{ type: String }],
  isAvailable: { type: Boolean, default: true, index: true },
  discount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  soldCount: { type: Number, default: 0 }
}, { timestamps: true });

const Product = models.Product || model('Product', productSchema);
export default Product;
