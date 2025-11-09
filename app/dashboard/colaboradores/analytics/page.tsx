"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, TrendingUp, Package, DollarSign } from "lucide-react"
import { getOrders, getProducts } from "@/lib/data-manager"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export default function AnalyticsPage() {
  const router = useRouter()
  const [salesData, setSalesData] = useState<any[]>([])
  const [topProducts, setTopProducts] = useState<any[]>([])

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("sertimed_auth")
    if (!isAuthenticated) {
      router.push("/dashboard/colaboradores/login")
      return
    }

    loadAnalytics()
  }, [router])

  const loadAnalytics = () => {
    const orders = getOrders()
    const products = getProducts()

    // Calculate monthly sales from January 2025 onwards
    const monthlySales: { [key: string]: number } = {}
    const productSales: { [key: string]: { name: string; quantity: number; revenue: number } } = {}

    orders.forEach((order) => {
      if (order.status === "entregada") {
        const date = new Date(order.date)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

        if (date >= new Date("2025-01-01")) {
          monthlySales[monthKey] = (monthlySales[monthKey] || 0) + order.total
        }

        // Track product sales
        order.items.forEach((item) => {
          const productId = item.productId || item.product
          if (!productSales[productId]) {
            productSales[productId] = {
              name: item.productName || item.product,
              quantity: 0,
              revenue: 0,
            }
          }
          productSales[productId].quantity += item.quantity
          const product = products.find((p) => p.id === productId || p.name === item.product)
          if (product) {
            productSales[productId].revenue += product.price * item.quantity
          }
        })
      }
    })

    // Format sales data for chart
    const salesChartData = Object.entries(monthlySales)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({
        month: new Date(month + "-01").toLocaleDateString("es-GT", { month: "short", year: "numeric" }),
        ventas: total,
        total: total, // Added for display of total sales value
      }))

    // Get top 10 products by quantity sold
    const topProductsData = Object.values(productSales)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10)

    setSalesData(salesChartData)
    setTopProducts(topProductsData)
  }

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8",
    "#82CA9D",
    "#FFC658",
    "#FF6B9D",
    "#C084FC",
    "#34D399",
  ]

  const totalSales = salesData.reduce((sum, item) => sum + item.ventas, 0)
  const totalProductsSold = topProducts.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ChevronLeft className="mr-2 h-4 w-4" />
        Volver al Dashboard
      </Button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Análisis de Ventas</h1>
        <p className="text-muted-foreground">Estadísticas detalladas desde Enero 2025</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Q{totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Desde Enero 2025</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productos Vendidos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProductsSold}</div>
            <p className="text-xs text-muted-foreground">Unidades totales</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promedio Mensual</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              Q{salesData.length > 0 ? Math.round(totalSales / salesData.length).toLocaleString() : 0}
            </div>
            <p className="text-xs text-muted-foreground">Por mes</p>
          </CardContent>
        </Card>
      </div>

      {/* Sales Chart */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Ventas Mensuales</CardTitle>
          <CardDescription>Evolución de ventas desde Enero 2025</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value: number) => `Q${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="ventas" fill="#0ea5e9" name="Ventas Totales (Q)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Products Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Productos Más Vendidos</CardTitle>
            <CardDescription>Top 10 por cantidad</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={topProducts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="quantity" fill="#0ea5e9" name="Unidades Vendidas" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribución de Ventas</CardTitle>
            <CardDescription>Por producto (Top 10)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  data={topProducts}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="quantity"
                >
                  {topProducts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Products Table */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Detalle de Productos Más Vendidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.quantity} unidades vendidas</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold">Q{product.revenue.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Ingresos totales</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
