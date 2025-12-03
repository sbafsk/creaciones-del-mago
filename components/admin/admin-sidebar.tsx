"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Image,
  Wrench,
  DollarSign,
  Phone,
  Users,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Productos", href: "/admin/products", icon: Package },
  { name: "Banners", href: "/admin/banners", icon: Image, disabled: true },
  { name: "Servicios", href: "/admin/services", icon: Wrench, disabled: true },
  { name: "Precios", href: "/admin/prices", icon: DollarSign, disabled: true },
  { name: "Contacto", href: "/admin/contact", icon: Phone, disabled: true },
  { name: "Usuarios", href: "/admin/users", icon: Users, disabled: true },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:block w-64 border-r bg-card min-h-[calc(100vh-4rem)]">
      <nav className="space-y-1 p-4">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          const isDisabled = item.disabled

          return (
            <Link
              key={item.name}
              href={isDisabled ? "#" : item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-violet-600 text-white"
                  : isDisabled
                    ? "text-muted-foreground cursor-not-allowed opacity-50"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={(e) => {
                if (isDisabled) e.preventDefault()
              }}
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
              {isDisabled && (
                <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded">Próximamente</span>
              )}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
