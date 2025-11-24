"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, MessageCircle, Trash2 } from "lucide-react"
import { CartItem } from "@/components/cart-item"
import { useCart } from "@/lib/cart-context"
import { useI18n } from "@/hooks/use-i18n"
import { openWhatsAppWithCart } from "@/lib/whatsapp"
import { useState } from "react"

export function CartSheet() {
  const { items, total, itemCount, clearCart } = useCart()
  const { formatCurrency } = useI18n()
  const [open, setOpen] = useState(false)

  const handleCheckout = () => {
    if (items.length === 0) return

    openWhatsAppWithCart(items, total)
    setOpen(false)
  }

  const handleClearCart = () => {
    if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
      clearCart()
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <ShoppingCart className="h-4 w-4" />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-violet-600 text-white text-xs flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
          <span className="sr-only">Carrito de compras ({itemCount} items)</span>
        </Button>
      </SheetTrigger>

      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Carrito de Compras</span>
            {items.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-destructive"
                onClick={handleClearCart}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Vaciar
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingCart className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">Tu carrito está vacío</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Comienza a agregar productos para crear tu pedido
            </p>
            <Button asChild onClick={() => setOpen(false)}>
              <a href="/catalog">Explorar Catálogo</a>
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-0">
                {items.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>
            </ScrollArea>

            {/* Cart Summary */}
            <div className="space-y-4 pt-4">
              <Separator />

              {/* Subtotal */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatCurrency(total)}</span>
              </div>

              {/* Item Count */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {itemCount} {itemCount === 1 ? "producto" : "productos"}
                </span>
              </div>

              <Separator />

              {/* Total */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-bold text-violet-600">{formatCurrency(total)}</span>
              </div>

              {/* Checkout Button */}
              <Button onClick={handleCheckout} className="w-full" size="lg">
                <MessageCircle className="h-5 w-5 mr-2" />
                Enviar Pedido por WhatsApp
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Serás redirigido a WhatsApp para confirmar tu pedido
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
