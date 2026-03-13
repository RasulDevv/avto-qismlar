import { Schema, model, models } from 'mongoose';

const orderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    sku: String,
    image: String,
    price: Number,
    quantity: Number
  }],
  totalPrice: { type: Number, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  note: { type: String, default: '' },
  status: {
    type: String,
    enum: ['yangi', 'tasdiqlangan', 'yetkazilmoqda', 'yakunlangan', 'bekor qilingan'],
    default: 'yangi',
    index: true
  }
}, { timestamps: true });

const Order = models.Order || model('Order', orderSchema);
export default Order;
