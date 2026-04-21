import { Bag } from "@/stores/bag.store";

export function calculateTotalValue(cart: Bag[]) {
  return Object.values(
    cart.reduce((acc, { product, count }) => {
      const { name, price } = product;
      const id = product?.id || "";

      if (acc[id]) {
        acc[id].quantity += count;
        acc[id].totalValue += price;
      } else {
        acc[id] = {
          id: id,
          name: name,
          quantity: 1,
          totalValue: price,
        };
      }

      return acc;
    }, {} as any)
  );
}
