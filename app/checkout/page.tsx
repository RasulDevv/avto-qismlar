import { CheckoutForm } from '@/components/forms/checkout-form';
import { Container } from '@/components/shared/container';

export default function CheckoutPage() {
  return <Container><div className="py-10"><h1 className="mb-8 text-4xl font-black">Checkout</h1><CheckoutForm /></div></Container>;
}
