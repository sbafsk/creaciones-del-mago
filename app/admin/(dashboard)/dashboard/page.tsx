import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react"

export default function AdminDashboardPage() {
  const stats = [
    {
      title: "Total Productos",
      value: "0",
      icon: Package,
      description: "Productos en el catálogo",
    },
    {
      title: "Pedidos Pendientes",
      value: "0",
      icon: ShoppingCart,
      description: "Pendientes de procesar",
    },
    {
      title: "Usuarios",
      value: "1",
      icon: Users,
      description: "Usuarios registrados",
    },
    {
      title: "Ventas del Mes",
      value: "$0",
      icon: DollarSign,
      description: "Ingresos mensuales",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido al panel de administración de Creaciones del Mago
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Próximos Pasos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">1. Configurar Base de Datos</h3>
              <p className="text-sm text-muted-foreground">
                Crea una base de datos PostgreSQL en Vercel y ejecuta el script de migración ubicado en{" "}
                <code className="bg-muted px-1 py-0.5 rounded">db/schema.sql</code>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">2. Agregar Productos</h3>
              <p className="text-sm text-muted-foreground">
                Ve a la sección de Productos para comenzar a agregar productos al catálogo
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">3. Configurar Variables de Entorno</h3>
              <p className="text-sm text-muted-foreground">
                Asegúrate de tener configuradas las variables <code className="bg-muted px-1 py-0.5 rounded">AUTH_SECRET</code>,{" "}
                <code className="bg-muted px-1 py-0.5 rounded">POSTGRES_URL</code> y otras necesarias
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
