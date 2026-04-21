import { isMobile, isTablet } from "react-device-detect";

export function sendMessageWhatsapp(phone: string, message?: string) {
  if (typeof window === "undefined" || !phone) return;
  const phoneNumber = phone.replace(/[^0-9]+/g, "");
  if (isMobile || isTablet) {
    const url = new URL(`whatsapp://send?phone=55${phoneNumber}`);
    if (message) {
      url.searchParams.set("text", message);
    }

    return window.open(url, "_blank");
  }

  const url = new URL(`https://web.whatsapp.com/send?phone=55${phoneNumber}`);
  if (message) {
    const messageFormatted = message || "";
    url.searchParams.set("text", messageFormatted);
  }
  return window.open(url, "_blank");
}

// export function newOrderMessage(order: OrderDTO) {
//   const address = Object.entries(order.address)
//     .map(([key, value]) => ({
//       [key]: value,
//     }))
//     .join(", ");
//   return `Olá,

// Você tem um novo pedido para entrega. Aqui estão os detalhes:

// 📦 Número do Pedido: ${order.id}

// Endereço de Entrega:
// 🏠 ${address}

// Contato do Cliente:
// 📞 ${order.customer.phone}

// Itens do Pedido:

// ${order.orders.map((order) => `${order.count}x - ${order.product.name}\n`)}

// 💳 Forma de Pagamento: ${order.paymentMethod}
// 💵 Total a Receber: ${formatPrice(order.price)}

// Localização(imprecisa):
// ${generateLocationLink(address)}

// Por favor, confirme o recebimento desta mensagem e qualquer dúvida estou à disposição.

// Obrigada!`;
// }
