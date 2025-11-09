"use client"

import { useCart } from "@/lib/cart-context"
import { getOrders, addOrder, type Order } from "@/lib/data-manager"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag, Package, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { useCurrency } from "@/lib/currency-context"
import { useRouter } from "next/navigation"

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()
  const [customerName, setCustomerName] = useState("")
  const [customerAddress, setCustomerAddress] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [userOrders, setUserOrders] = useState<Order[]>([])
  const { convertPrice, currency } = useCurrency()
  const router = useRouter()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const savedName = localStorage.getItem("sertimed-customer-name")
    const savedAddress = localStorage.getItem("sertimed-customer-address")
    const savedPhone = localStorage.getItem("sertimed-customer-phone")
    if (savedName) setCustomerName(savedName)
    if (savedAddress) setCustomerAddress(savedAddress)
    if (savedPhone) setCustomerPhone(savedPhone)

    loadUserOrders()

    const handleStorageChange = () => loadUserOrders()
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const loadUserOrders = () => {
    const savedName = localStorage.getItem("sertimed-customer-name")
    if (savedName) {
      const allOrders = getOrders()
      const myOrders = allOrders.filter((o) => o.customerName === savedName)
      setUserOrders(myOrders)
    }
  }

  const handleProcessOrder = () => {
    if (!customerName.trim() || !customerAddress.trim() || !customerPhone.trim()) {
      toast.error("Por favor completa tu nombre, dirección y teléfono")
      return
    }

    if (items.length === 0) {
      toast.error("Tu carrito está vacío")
      return
    }

    localStorage.setItem("sertimed-customer-name", customerName)
    localStorage.setItem("sertimed-customer-address", customerAddress)
    localStorage.setItem("sertimed-customer-phone", customerPhone)

    const order = addOrder({
      customerName,
      customerAddress,
      customerPhone,
      items: items.map((item) => ({
        productId: item.id,
        productName: item.name,
        productCode: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
      total,
      status: "nueva",
    })

    toast.success("¡Orden procesada exitosamente!")
    clearCart()
    loadUserOrders()
  }

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "nueva":
        return "bg-blue-500"
      case "pendiente":
        return "bg-yellow-500"
      case "procesando":
        return "bg-orange-500"
      case "entregada":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "nueva":
        return "Nueva"
      case "pendiente":
        return "Pendiente"
      case "procesando":
        return "Procesando"
      case "entregada":
        return "Entregada"
      default:
        return status
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
            <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío</h1>
            <p className="text-muted-foreground mb-8">Agrega productos para comenzar tu compra</p>
            <Button asChild size="lg">
              <Link href="/productos-consumo">Explorar Productos</Link>
            </Button>
          </div>

          {userOrders.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Órdenes Pendientes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {userOrders.slice(0, 6).map((order) => (
                    <div key={order.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-sm">{order.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString("es-GT", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(order.status)}`}
                        >
                          {getStatusText(order.status)}
                        </span>
                      </div>
                      <div className="space-y-1 text-xs mb-2">
                        {order.items.map((item, idx) => (
                          <p key={idx} className="text-muted-foreground truncate">
                            {item.quantity}x {item.productName}
                          </p>
                        ))}
                      </div>
                      <p className="font-semibold text-sm">
                        {currency === "Q" &&
                          `Q${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        {currency === "$" &&
                          `$${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        {currency === "L" &&
                          `L${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">Carrito de Compras</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Left side - Products first */}
        <div className="lg:col-span-2 space-y-3 md:space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-3 md:p-6">
                <div className="flex gap-3 md:gap-4">
                  <Link href={`/producto/${item.id}`}>
                    <div className="relative h-20 w-20 md:h-24 md:w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted cursor-pointer hover:opacity-80 transition-opacity">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/producto/${item.id}`}>
                      <h3 className="font-semibold text-base md:text-lg mb-1 hover:text-primary transition-colors truncate cursor-pointer">
                        {item.name}
                      </h3>
                    </Link>
                    <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-3 line-clamp-1">
                      {item.category === "consumables" && "Producto de Consumo"}
                      {item.category === "equipment" && "Equipo Nuevo"}
                      {item.category === "refurbished" && "Equipo Reacondicionado"}
                    </p>

                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-1 md:gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 md:h-8 md:w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3 md:h-4 md:w-4" />
                        </Button>
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => {
                            const num = Number.parseInt(e.target.value) || 1
                            updateQuantity(item.id, num)
                          }}
                          className="w-10 md:w-12 text-center font-medium text-xs md:text-base py-1 md:py-2 h-7 md:h-8"
                        />
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 md:h-8 md:w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3 md:h-4 md:w-4" />
                        </Button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm md:text-xl font-bold text-primary">
                          {currency === "Q" &&
                            `Q${(convertPrice(item.price) * item.quantity).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                          {currency === "$" &&
                            `$${(convertPrice(item.price) * item.quantity).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                          {currency === "L" &&
                            `L${(convertPrice(item.price) * item.quantity).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        </p>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          {currency === "Q" &&
                            `Q${convertPrice(item.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} c/u`}
                          {currency === "$" &&
                            `$${convertPrice(item.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} c/u`}
                          {currency === "L" &&
                            `L${convertPrice(item.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} c/u`}
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    className="flex-shrink-0 h-8 w-8 md:h-10 md:w-10"
                  >
                    <Trash2 className="h-4 w-4 md:h-5 md:w-5 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {items.length > 0 && userOrders.length > 0 && (
            <>
              <Separator className="my-4 md:my-8" />
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                  <Package className="h-5 w-5 md:h-6 md:w-6" />
                  Órdenes Pendientes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {userOrders.slice(0, 6).map((order) => (
                    <Card key={order.id}>
                      <CardContent className="p-3 md:p-4">
                        <div className="flex items-start justify-between mb-2 md:mb-3">
                          <div>
                            <p className="font-semibold text-sm">{order.id}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {new Date(order.createdAt).toLocaleDateString("es-GT")}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(order.status)}`}
                          >
                            {getStatusText(order.status)}
                          </span>
                        </div>
                        <div className="space-y-1 text-xs mb-2">
                          {order.items.map((item, idx) => (
                            <p key={idx} className="text-muted-foreground truncate">
                              {item.quantity}x {item.productName}
                            </p>
                          ))}
                        </div>
                        <p className="font-semibold text-sm">
                          {currency === "Q" &&
                            `Q${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                          {currency === "$" &&
                            `$${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                          {currency === "L" &&
                            `L${convertPrice(order.total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </>
          )}

          <Button variant="outline" onClick={clearCart} className="w-full bg-transparent text-xs md:text-base">
            Vaciar Carrito
          </Button>
        </div>

        {/* Right side - Order summary */}
        <div className="lg:col-span-1 order-first lg:order-last">
          <Card className="lg:sticky lg:top-24">
            <CardContent className="p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Resumen del Pedido</h2>

              <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                <div>
                  <Label htmlFor="customerName" className="text-xs md:text-sm">
                    Nombre Completo
                  </Label>
                  <Input
                    id="customerName"
                    placeholder="Tu nombre"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="text-xs md:text-base py-2 md:py-3 h-8 md:h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="customerAddress" className="text-xs md:text-sm">
                    Dirección de Envío
                  </Label>
                  <Input
                    id="customerAddress"
                    placeholder="Dirección completa"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="text-xs md:text-base py-2 md:py-3 h-8 md:h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="customerPhone" className="text-xs md:text-sm">
                    Número de Teléfono
                  </Label>
                  <Input
                    id="customerPhone"
                    placeholder="+502 0000 0000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="text-xs md:text-base py-2 md:py-3 h-8 md:h-10"
                  />
                </div>
              </div>

              <Separator className="my-3 md:my-4" />

              <div className="space-y-2 md:space-y-3 mb-4 md:mb-6">
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">
                    {currency === "Q" &&
                      `Q${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    {currency === "$" &&
                      `$${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                    {currency === "L" &&
                      `L${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </span>
                </div>
                <div className="flex justify-between text-xs md:text-sm">
                  <span className="text-muted-foreground">Envío</span>
                  <span className="font-medium">A calcular</span>
                </div>
              </div>

              <Separator className="my-3 md:my-4" />

              <div className="flex justify-between mb-4 md:mb-6">
                <span className="font-semibold text-sm md:text-lg">Total</span>
                <span className="text-lg md:text-2xl font-bold text-primary">
                  {currency === "Q" &&
                    `Q${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  {currency === "$" &&
                    `$${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  {currency === "L" &&
                    `L${convertPrice(total).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
              </div>

              <Button
                size="lg"
                className="w-full mb-2 md:mb-3 text-xs md:text-base py-2 md:py-3 h-9 md:h-11"
                onClick={handleProcessOrder}
              >
                Procesar Orden
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="w-full bg-transparent text-xs md:text-base py-2 md:py-3 h-9 md:h-11"
                asChild
              >
                <Link href="/productos-consumo">Continuar Comprando</Link>
              </Button>

              <div className="mt-4 md:mt-6 p-3 md:p-4 bg-muted rounded-lg">
                <p className="text-xs md:text-sm text-muted-foreground">
                  ¿Necesitas ayuda? Contáctanos al{" "}
                  <a href="tel:+50232235950" className="text-primary font-medium hover:underline">
                    +502 3223 5950
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
