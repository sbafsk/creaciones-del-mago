import type { CartItem } from "./cart-context"
import { BUSINESS_INFO } from "./constants"

/**
 * Generates a WhatsApp message with cart items and order details
 */
export function generateWhatsAppMessage(items: CartItem[], total: number): string {
  if (items.length === 0) {
    return ""
  }

  const lines: string[] = []

  // Greeting
  lines.push("¡Hola! Me gustaría hacer un pedido:")
  lines.push("")

  // Items
  lines.push("*Productos:*")
  items.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity
    lines.push(
      `${index + 1}. *${item.product.title}*`,
      `   Cantidad: ${item.quantity}`,
      `   Precio unitario: ${formatCurrency(item.product.price, item.product.currency)}`,
      `   Subtotal: ${formatCurrency(itemTotal, item.product.currency)}`,
      ""
    )
  })

  // Total
  lines.push(`*Total: ${formatCurrency(total, "UYU")}*`)
  lines.push("")

  // Footer
  lines.push("Gracias!")

  return lines.join("\n")
}

/**
 * Opens WhatsApp with a pre-filled message
 */
export function openWhatsAppWithCart(items: CartItem[], total: number): void {
  const message = generateWhatsAppMessage(items, total)
  const encodedMessage = encodeURIComponent(message)

  // Remove + and spaces from phone number for WhatsApp API
  const phoneNumber = BUSINESS_INFO.contact.phone.replace(/[+\s-]/g, "")

  // Use WhatsApp API URL
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`

  // Open in new window
  window.open(whatsappUrl, "_blank")
}

/**
 * Format currency for display
 */
function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
