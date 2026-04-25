// app/routes/cart.tsx
import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';
import {CartForm} from '@shopify/hydrogen';

export async function action({request, context}: ActionFunctionArgs) {
  const {cart} = context;
  const formData = await request.formData();
  const {action, inputs} = CartForm.getFormInput(formData);

  let result;

  switch (action) {
    case CartForm.ACTIONS.LinesAdd:
      result = await cart.addLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesUpdate:
      result = await cart.updateLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesRemove:
      result = await cart.removeLines(inputs.lineIds);
      break;
    case CartForm.ACTIONS.DiscountCodesUpdate: {
      const code = inputs.discountCode;
      result = await cart.updateDiscountCodes(code ? [code] : []);
      break;
    }
    default:
      throw new Error(`Acción de carrito no reconocida: ${action}`);
  }

  const cartId  = result?.cart?.id;
  const headers = cartId ? cart.setCartId(result.cart.id) : new Headers();

  return json(
    {cart: result.cart, errors: result.errors ?? []},
    {headers},
  );
}

export default function CartPage() {
  return null;
}