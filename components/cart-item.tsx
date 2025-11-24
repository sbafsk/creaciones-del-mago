"use client"

import { memo } from "react"
import Image from "next/image"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useI18n } from "@/hooks/use-i18n"
import type { CartItem as CartItemType } from "@/lib/cart-context"

interface CartItemProps {
  item: CartItemType
}

const CartItemComponent = ({ item }: CartItemProps) => {
  const { updateQuantity, removeItem } = useCart()
  const { formatCurrency } = useI18n()

  const handleIncrement = () => {
    updateQuantity(item.product.id, item.quantity + 1)
  }

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.product.id, item.quantity - 1)
    }
  }

  const handleRemove = () => {
    removeItem(item.product.id)
  }

  const itemTotal = item.product.price * item.quantity

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">
      {/* Product Image */}
      <div className="relative w-20 h-20 flex-shrink-0 rounded-md overflow-hidden bg-muted">
        <Image
          src={item.product.images[0] || "/placeholder.svg"}
          alt={item.product.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-foreground text-sm mb-1 truncate">{item.product.title}</h4>
        <p className="text-xs text-muted-foreground mb-2">{item.product.category}</p>

        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              onClick={handleDecrement}
              aria-label="Disminuir cantidad"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium min-w-[2ch] text-center">{item.quantity}</span>
            <Button
              variant="outline"
              size="sm"
              className="h-7 w-7 p-0"
              onClick={handleIncrement}
              aria-label="Aumentar cantidad"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          {/* Price */}
          <div className="text-right">
            <div className="font-semibold text-sm">{formatCurrency(itemTotal)}</div>
            {item.quantity > 1 && (
              <div className="text-xs text-muted-foreground">
                {formatCurrency(item.product.price)} c/u
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <div className="flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
          onClick={handleRemove}
          aria-label="Eliminar producto"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

export const CartItem = memo(CartItemComponent)
