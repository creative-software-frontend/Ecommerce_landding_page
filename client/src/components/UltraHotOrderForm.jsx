import OrderForm from './OrderForm';

/**
 * Ultra Hot Capsules order form wrapper preserving shared validation and backend integration.
 */
function UltraHotOrderForm({ product }) {
  return <OrderForm product={product} variant="ultra-hot" />;
}

export default UltraHotOrderForm;
