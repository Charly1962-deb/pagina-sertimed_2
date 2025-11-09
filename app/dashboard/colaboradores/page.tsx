"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  DollarSign,
  Wrench,
  Plus,
  Edit,
  LogOut,
  AlertCircle,
  Trash,
  X,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  getProducts,
  addProduct as addProductToStorage,
  updateProduct as updateProductInStorage,
  deleteProduct as deleteProductFromStorage,
  getOrders,
  updateOrderStatus as updateOrderStatusInStorage,
  getServiceRequests,
  updateServiceStatus as updateServiceStatusInStorage,
  type Product,
} from "@/lib/data-manager"

interface ExtendedProduct {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: "consumables" | "equipment" | "refurbished"
  subcategory?: string
  inStock: boolean
  featured?: boolean
  quantity?: number
  characteristics?: string
  usageRecommendations?: string
  productCode?: string
  media?: string[]
  videos?: string[]
  sku?: string
  technicalSpecifications?: string
  warrantyDescription?: string
  status?: "available" | "unavailable" // Added for new field
  createdDate?: string // Added for new field
}

interface Order {
  id: string
  customer: string
  items: { product: string; quantity: number; productName?: string; productCode?: string }[] // Added productName and productCode for better display
  status: "nueva" | "pendiente" | "procesando" | "entregada"
  total: number
  date: Date
  customerName?: string
  address?: string
  phone?: string
}

interface ServiceRequest {
  id: string
  client: string
  equipment: string
  issue: string
  priority: "high" | "medium" | "low"
  status: "nueva" | "pendiente" | "procesando" | "completada"
  date: Date
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "text-red-500"
    case "medium":
      return "text-yellow-500"
    case "low":
      return "text-green-500"
    default:
      return "text-muted-foreground"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "nueva":
      return "text-purple-500"
    case "pendiente":
      return "text-yellow-500"
    case "procesando":
      return "text-blue-500"
    case "entregada":
      return "text-green-500"
    case "completada":
      return "text-green-500"
    default:
      return "text-muted-foreground"
  }
}

const isProductNew = (createdDate: string | undefined, daysThreshold = 7): boolean => {
  if (!createdDate) return false
  const now = new Date()
  const creationDate = new Date(createdDate)
  const diffInTime = now.getTime() - creationDate.getTime()
  const diffInDays = diffInTime / (1000 * 3600 * 24)
  return diffInDays <= daysThreshold
}

const getOrderNumber = (orderIndex: number): string => {
  const now = new Date()
  const day = String(now.getDate()).padStart(2, "0")
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const year = String(now.getFullYear()).slice(-2)
  const orderNum = String(orderIndex + 1).padStart(7, "0")
  return `ORD-${day}${month}${year}-SM-${orderNum}`
}

const getOrderId = (index: number): string => {
  const stored = localStorage.getItem("orderNumberCounter") || "0"
  const counter = Number.parseInt(stored) + 1
  localStorage.setItem("orderNumberCounter", counter.toString())
  return getOrderNumber(counter - 1)
}

export default function ColaboradoresDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [products, setProducts] = useState<Product[]>([])
  const [isAddProductOpen, setIsAddProductOpen] = useState(false)
  const [isEditProductOpen, setIsEditProductOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("") // This seems unused, can be removed if not needed for edit dialog image preview
  const [mediaFiles, setMediaFiles] = useState<string[]>([])
  const [videoFiles, setVideoFiles] = useState<string[]>([])

  const [orders, setOrders] = useState<Order[]>([])
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([])

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("sertimed_auth")
    if (!isAuthenticated) {
      router.push("/dashboard/colaboradores/login")
      return
    }

    loadAllData()

    // Listen for storage changes
    const handleStorageChange = () => loadAllData()
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [router])

  const loadAllData = () => {
    setProducts(getProducts())
    setOrders(getOrders())
    setServiceRequests(getServiceRequests())
  }

  const handleLogout = () => {
    localStorage.removeItem("sertimed_auth")
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión exitosamente",
    })
    router.push("/dashboard/colaboradores/login")
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Error",
          description: "La imagen no debe superar 5MB",
          variant: "destructive",
        })
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Function to handle removal of media files
  const removeMediaFile = (indexToRemove: number, type: "image" | "video") => {
    if (type === "image") {
      setMediaFiles((prev) => prev.filter((_, index) => index !== indexToRemove))
    } else {
      setVideoFiles((prev) => prev.filter((_, index) => index !== indexToRemove))
    }
  }

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video") => {
    const files = Array.from(e.target.files || [])
    const maxFiles = type === "image" ? 5 : 2
    const maxSize = type === "image" ? 5 * 1024 * 1024 : 50 * 1024 * 1024

    if (files.length + (type === "image" ? mediaFiles.length : videoFiles.length) > maxFiles) {
      toast({
        title: "Error",
        description: `Solo puedes subir máximo ${maxFiles} ${type === "image" ? "imágenes" : "videos"} en total`,
        variant: "destructive",
      })
      return
    }

    files.forEach((file) => {
      if (file.size > maxSize) {
        toast({
          title: "Error",
          description: `El archivo ${file.name} no debe superar ${type === "image" ? "5MB" : "50MB"}`,
          variant: "destructive",
        })
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        if (type === "image") {
          setMediaFiles((prev) => [...prev, reader.result as string])
        } else {
          setVideoFiles((prev) => [...prev, reader.result as string])
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (mediaFiles.length === 0) {
      toast({
        title: "Error",
        description: "Por favor sube al menos una imagen del producto",
        variant: "destructive",
      })
      return
    }

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: Number(formData.get("price")),
      image: mediaFiles[0],
      category: formData.get("category") as "consumables" | "equipment" | "refurbished",
      features: (formData.get("characteristics") as string).split("\n").filter((f) => f.trim()),
      specifications: [], // Ensure specifications is an array if it's expected in the interface
      usageRecommendations: (formData.get("usageRecommendations") as string).split("\n").filter((r) => r.trim()),
      stock: Number(formData.get("quantity")),
      productCode: formData.get("productCode") as string,
      media: mediaFiles,
      videos: videoFiles,
      sku: formData.get("sku") as string,
      technicalSpecifications: formData.get("technicalSpecifications") as string,
      warrantyDescription: formData.get("warrantyDescription") as string,
      status: (formData.get("status") as "available" | "unavailable") || "available", // Added product status field
      createdDate: new Date().toISOString(), // Track creation date for "new" badge
    }

    addProductToStorage(newProduct)
    setProducts(getProducts())
    setIsAddProductOpen(false)
    setMediaFiles([])
    setVideoFiles([])
    toast({
      title: "Producto agregado",
      description: `${newProduct.name} ha sido agregado al inventario`,
    })
  }

  const handleEditProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!editingProduct) return

    const formData = new FormData(e.currentTarget)
    const updates: Partial<Product> = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: Number(formData.get("price")),
      // If no new image is uploaded, keep the existing one. If mediaFiles is empty and editingProduct.media exists, use that.
      image: mediaFiles.length > 0 ? mediaFiles[0] : editingProduct.image,
      category: formData.get("category") as "consumables" | "equipment" | "refurbished",
      features: (formData.get("characteristics") as string).split("\n").filter((f) => f.trim()),
      usageRecommendations: (formData.get("usageRecommendations") as string).split("\n").filter((r) => r.trim()),
      stock: Number(formData.get("quantity")),
      productCode: formData.get("productCode") as string,
      media: mediaFiles.length > 0 ? mediaFiles : editingProduct.media, // Use new media if available, otherwise keep existing
      videos: videoFiles.length > 0 ? videoFiles : editingProduct.videos, // Use new videos if available, otherwise keep existing
      sku: formData.get("sku") as string,
      technicalSpecifications: formData.get("technicalSpecifications") as string,
      warrantyDescription: formData.get("warrantyDescription") as string,
      status: (formData.get("status") as "available" | "unavailable") || editingProduct.status, // Update status
    }

    updateProductInStorage(editingProduct.id, updates)
    setProducts(getProducts())
    setIsEditProductOpen(false)
    setEditingProduct(null)
    setImagePreview("") // Clear preview
    setMediaFiles([]) // Clear temporary uploads
    setVideoFiles([]) // Clear temporary uploads
    toast({
      title: "Producto actualizado",
      description: `${updates.name} ha sido actualizado`,
    })
  }

  const handleDeleteProduct = (productId: string) => {
    deleteProductFromStorage(productId)
    setProducts(getProducts())
    toast({
      title: "Producto eliminado",
      description: "El producto ha sido eliminado del inventario",
    })
  }

  const changeOrderStatus = (orderId: string, newStatus: Order["status"]) => {
    updateOrderStatusInStorage(orderId, newStatus)
    setOrders(getOrders())
    toast({
      title: "Estado actualizado",
      description: `Orden ${orderId} ahora está en estado: ${newStatus}`,
    })
  }

  const changeServiceStatus = (serviceId: string, newStatus: ServiceRequest["status"]) => {
    updateServiceStatusInStorage(serviceId, newStatus)
    setServiceRequests(getServiceRequests())
    toast({
      title: "Estado actualizado",
      description: `Servicio ${serviceId} ahora está en estado: ${newStatus}`,
    })
  }

  // Calculate stats
  const totalProducts = products.length
  const consumables = products.filter((p) => p.category === "consumables").length
  const equipment = products.filter((p) => p.category === "equipment").length
  const refurbished = products.filter((p) => p.category === "refurbished").length

  const sortedProducts = [...products].sort((a, b) => {
    const aTime = Number.parseInt(a.id.split("-")[1] || "0")
    const bTime = Number.parseInt(b.id.split("-")[1] || "0")
    return bTime - aTime
  })

  const sortedOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  const sortedServices = [...serviceRequests].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const deliveredOrders = orders.filter((o) => o.status === "entregada")
  const monthlySales = deliveredOrders.reduce((sum, order) => sum + order.total, 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Colaboradores</h1>
          <p className="text-muted-foreground">Panel de control para gestión de SertiMed</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="h-4 w-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Productos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">En catálogo activo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Pendientes</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sortedOrders.filter((o) => o.status === "pendiente").length}</div>
            <p className="text-xs text-muted-foreground">Requieren atención</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Servicios Activos</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{serviceRequests.length}</div>
            <p className="text-xs text-muted-foreground">Solicitudes de servicio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas del Mes</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Q{monthlySales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Órdenes entregadas</p>
            <Button
              variant="link"
              className="mt-2 p-0 h-auto"
              onClick={() => router.push("/dashboard/colaboradores/analytics")}
            >
              Ver análisis detallado →
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Resumen
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Órdenes
          </TabsTrigger>
          <TabsTrigger value="services">
            <Wrench className="h-4 w-4 mr-2" />
            Servicios
          </TabsTrigger>
          <TabsTrigger value="inventory">
            <Package className="h-4 w-4 mr-2" />
            Inventario
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Órdenes por Estado</CardTitle>
              <CardDescription>Organiza y gestiona órdenes según su estado actual</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Nueva Column */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-purple-500" />
                    Recién Llegadas ({sortedOrders.filter((o) => o.status === "nueva").length})
                  </h3>
                  <div className="space-y-2">
                    {sortedOrders
                      .filter((o) => o.status === "nueva")
                      .map((order) => (
                        <Card key={order.id} className="border-purple-200 bg-purple-50/50">
                          <CardContent className="p-3">
                            <p className="font-semibold text-sm">{order.id}</p>
                            <p className="text-xs text-muted-foreground mb-1">{order.customerName || order.customer}</p>
                            <p className="text-xs text-muted-foreground mb-1">
                              {order.address && `📍 ${order.address}`}
                            </p>
                            <p className="text-xs text-muted-foreground mb-2">{order.phone && `📞 ${order.phone}`}</p>
                            <div className="text-xs space-y-1 mb-2">
                              {order.items.map((item, idx) => (
                                <p key={idx} className="font-medium">
                                  • {item.productName || item.product}
                                  {item.productCode && ` (${item.productCode})`}
                                  <span className="text-muted-foreground"> x{item.quantity}</span>
                                </p>
                              ))}
                            </div>
                            <p className="text-sm font-bold mb-2">Q{order.total.toLocaleString()}</p>
                            <Select onValueChange={(value) => changeOrderStatus(order.id, value as Order["status"])}>
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Cambiar estado" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pendiente">Pendiente</SelectItem>
                                <SelectItem value="procesando">Procesando</SelectItem>
                                <SelectItem value="entregada">Entregada</SelectItem>
                              </SelectContent>
                            </Select>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>

                {/* Pendiente Column */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                    Pendientes ({sortedOrders.filter((o) => o.status === "pendiente").length})
                  </h3>
                  <div className="space-y-2">
                    {sortedOrders
                      .filter((o) => o.status === "pendiente")
                      .map((order) => (
                        <Card key={order.id} className="border-yellow-200 bg-yellow-50/50">
                          <CardContent className="p-3">
                            <p className="font-semibold text-sm">{order.id}</p>
                            <p className="text-xs text-muted-foreground mb-1">{order.customerName || order.customer}</p>
                            <p className="text-xs text-muted-foreground mb-1">
                              {order.address && `📍 ${order.address}`}
                            </p>
                            <p className="text-xs text-muted-foreground mb-2">{order.phone && `📞 ${order.phone}`}</p>
                            <div className="text-xs space-y-1 mb-2">
                              {order.items.map((item, idx) => (
                                <p key={idx} className="font-medium">
                                  • {item.productName || item.product}
                                  {item.productCode && ` (${item.productCode})`}
                                  <span className="text-muted-foreground"> x{item.quantity}</span>
                                </p>
                              ))}
                            </div>
                            <p className="text-sm font-bold mb-2">Q{order.total.toLocaleString()}</p>
                            <Select onValueChange={(value) => changeOrderStatus(order.id, value as Order["status"])}>
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Cambiar estado" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="nueva">Nueva</SelectItem>
                                <SelectItem value="procesando">Procesando</SelectItem>
                                <SelectItem value="entregada">Entregada</SelectItem>
                              </SelectContent>
                            </Select>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>

                {/* Procesando Column */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-blue-500" />
                    Procesando ({sortedOrders.filter((o) => o.status === "procesando").length})
                  </h3>
                  <div className="space-y-2">
                    {sortedOrders
                      .filter((o) => o.status === "procesando")
                      .map((order) => (
                        <Card key={order.id} className="border-blue-200 bg-blue-50/50">
                          <CardContent className="p-3">
                            <p className="font-semibold text-sm">{order.id}</p>
                            <p className="text-xs text-muted-foreground mb-1">{order.customerName || order.customer}</p>
                            <p className="text-xs text-muted-foreground mb-1">
                              {order.address && `📍 ${order.address}`}
                            </p>
                            <p className="text-xs text-muted-foreground mb-2">{order.phone && `📞 ${order.phone}`}</p>
                            <div className="text-xs space-y-1 mb-2">
                              {order.items.map((item, idx) => (
                                <p key={idx} className="font-medium">
                                  • {item.productName || item.product}
                                  {item.productCode && ` (${item.productCode})`}
                                  <span className="text-muted-foreground"> x{item.quantity}</span>
                                </p>
                              ))}
                            </div>
                            <p className="text-sm font-bold mb-2">Q{order.total.toLocaleString()}</p>
                            <Select onValueChange={(value) => changeOrderStatus(order.id, value as Order["status"])}>
                              <SelectTrigger className="h-8 text-xs">
                                <SelectValue placeholder="Cambiar estado" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="nueva">Nueva</SelectItem>
                                <SelectItem value="pendiente">Pendiente</SelectItem>
                                <SelectItem value="entregada">Entregada</SelectItem>
                              </SelectContent>
                            </Select>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>

                {/* Entregada Column */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-green-500" />
                    Entregadas ({sortedOrders.filter((o) => o.status === "entregada").length})
                  </h3>
                  <div className="space-y-2">
                    {sortedOrders
                      .filter((o) => o.status === "entregada")
                      .map((order) => (
                        <Card key={order.id} className="border-green-200 bg-green-50/50">
                          <CardContent className="p-3">
                            <p className="font-semibold text-sm">{order.id}</p>
                            <p className="text-xs text-muted-foreground mb-1">{order.customerName || order.customer}</p>
                            <p className="text-xs text-muted-foreground mb-1">
                              {order.address && `📍 ${order.address}`}
                            </p>
                            <p className="text-xs text-muted-foreground mb-2">{order.phone && `📞 ${order.phone}`}</p>
                            <div className="text-xs space-y-1 mb-2">
                              {order.items.map((item, idx) => (
                                <p key={idx} className="font-medium">
                                  • {item.productName || item.product}
                                  {item.productCode && ` (${item.productCode})`}
                                  <span className="text-muted-foreground"> x{item.quantity}</span>
                                </p>
                              ))}
                            </div>
                            <p className="text-sm font-bold">Q{order.total.toLocaleString()}</p>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Solicitudes de Servicio por Estado</CardTitle>
              <CardDescription>Gestiona solicitudes de servicio técnico</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {["nueva", "pendiente", "procesando", "completada"].map((status) => (
                  <div key={status} className="space-y-3">
                    <h3 className="font-semibold text-sm capitalize">
                      {status} ({sortedServices.filter((s) => s.status === status).length})
                    </h3>
                    <div className="space-y-2">
                      {sortedServices
                        .filter((s) => s.status === status)
                        .map((service) => (
                          <Card
                            key={service.id}
                            className={
                              status === "nueva"
                                ? "border-purple-200 bg-purple-50/50"
                                : status === "pendiente"
                                  ? "border-yellow-200 bg-yellow-50/50"
                                  : status === "procesando"
                                    ? "border-blue-200 bg-blue-50/50"
                                    : "border-green-200 bg-green-50/50"
                            }
                          >
                            <CardContent className="p-3">
                              <div className="flex items-center justify-between mb-2">
                                <p className="font-semibold text-sm">{service.id}</p>
                                <Badge className={getPriorityColor(service.priority)}>{service.priority}</Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-1">{service.client}</p>
                              <p className="text-xs mb-1">
                                <span className="font-medium">Equipo:</span> {service.equipment}
                              </p>
                              <p className="text-xs mb-2">
                                <span className="font-medium">Problema:</span> {service.issue}
                              </p>
                              <Select
                                onValueChange={(value) =>
                                  changeServiceStatus(service.id, value as ServiceRequest["status"])
                                }
                              >
                                <SelectTrigger className="h-8 text-xs">
                                  <SelectValue placeholder="Cambiar estado" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="nueva">Nueva</SelectItem>
                                  <SelectItem value="pendiente">Pendiente</SelectItem>
                                  <SelectItem value="procesando">Procesando</SelectItem>
                                  <SelectItem value="completada">Completada</SelectItem>
                                </SelectContent>
                              </Select>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Órdenes</CardTitle>
              <CardDescription>Todas las órdenes de compra</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-semibold">{order.id}</p>
                        <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                      </div>
                      <p className="font-medium">{order.customerName || order.customer}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.map((item, idx) => (
                          <span key={idx}>
                            {item.productName || item.product} (x{item.quantity})
                            {idx < order.items.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">Q{order.total.toLocaleString()}</p>
                      <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                        Ver Detalles
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services">
          <Card>
            <CardHeader>
              <CardTitle>Solicitudes de Servicio Técnico</CardTitle>
              <CardDescription>Gestión de reparaciones y mantenimiento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedServices.map((service) => (
                  <div key={service.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <p className="font-semibold">{service.id}</p>
                        <Badge className={getPriorityColor(service.priority)}>Prioridad: {service.priority}</Badge>
                      </div>
                      <p className="font-medium">{service.client}</p>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Equipo:</span> {service.equipment}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Problema:</span> {service.issue}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="default" size="sm">
                        Asignar Técnico
                      </Button>
                      <Button variant="outline" size="sm">
                        Ver Detalles
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Inventario de Productos</CardTitle>
                <CardDescription>Gestión de catálogo y stock</CardDescription>
              </div>
              <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Producto
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Agregar Nuevo Producto</DialogTitle>
                    <DialogDescription>Complete la información del producto</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddProduct} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nombre del Producto</Label>
                        <Input id="name" name="name" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="price">Precio (Q)</Label>
                        <Input id="price" name="price" type="number" step="0.01" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Descripción</Label>
                      <Textarea id="description" name="description" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="category">Categoría</Label>
                        <Select name="category" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccione categoría" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="consumables">Productos de Consumo</SelectItem>
                            <SelectItem value="equipment">Equipos Nuevos</SelectItem>
                            <SelectItem value="refurbished">Equipos Reacondicionados</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quantity">Cantidad Disponible</Label>
                        <Input id="quantity" name="quantity" type="number" min="0" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="productCode">Código de Producto</Label>
                        <Input id="productCode" name="productCode" placeholder="Ej: MED-001" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="sku">SKU</Label>
                        <Input id="sku" name="sku" placeholder="Ej: SKU-001" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="characteristics">Características (una por línea)</Label>
                      <Textarea
                        id="characteristics"
                        name="characteristics"
                        placeholder="Especificación 1&#10;Especificación 2&#10;Especificación 3"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="technicalSpecifications">Especificaciones Técnicas</Label>
                      <Textarea
                        id="technicalSpecifications"
                        name="technicalSpecifications"
                        placeholder="Especificaciones técnicas aquí"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="usageRecommendations">Recomendaciones de Uso (una por línea)</Label>
                      <Textarea
                        id="usageRecommendations"
                        name="usageRecommendations"
                        placeholder="Recomendación 1&#10;Recomendación 2&#10;Recomendación 3"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="warrantyDescription">Descripción de Garantía</Label>
                      <Textarea
                        id="warrantyDescription"
                        name="warrantyDescription"
                        placeholder="Descripción de garantía aquí"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="status">Estado del Producto</Label>
                      <Select name="status" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione estado" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">Disponible</SelectItem>
                          <SelectItem value="unavailable">No Disponible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="images">Imágenes del Producto (máximo 5)</Label>
                      <Input
                        id="images"
                        name="images"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleMediaUpload(e, "image")}
                        required
                      />
                      {mediaFiles.length > 0 && (
                        <div className="grid grid-cols-5 gap-2 mt-2">
                          {mediaFiles.map((img, idx) => (
                            <div key={idx} className="relative h-20 w-20 rounded-md overflow-hidden border">
                              <img
                                src={img || "/placeholder.svg"}
                                alt={`Preview ${idx + 1}`}
                                className="object-cover w-full h-full"
                              />
                              <Button
                                size="icon"
                                variant="destructive"
                                className="absolute top-1 right-1 w-5 h-5 rounded-full"
                                onClick={() => removeMediaFile(idx, "image")}
                                aria-label="Eliminar imagen"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground">Máximo 5 imágenes de 5MB cada una</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="videos">Videos del Producto (máximo 2)</Label>
                      <Input
                        id="videos"
                        name="videos"
                        type="file"
                        accept="video/*"
                        multiple
                        onChange={(e) => handleMediaUpload(e, "video")}
                      />
                      {videoFiles.length > 0 && (
                        <div className="flex gap-2 mt-2">
                          {videoFiles.map((_, idx) => (
                            <div key={idx} className="relative flex items-center space-x-2 p-2 border rounded-md">
                              <Badge variant="secondary">Video {idx + 1}</Badge>
                              <Button
                                size="icon"
                                variant="destructive"
                                className="w-5 h-5 rounded-full"
                                onClick={() => removeMediaFile(idx, "video")}
                                aria-label="Eliminar video"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground">Máximo 2 videos de 50MB cada uno</p>
                    </div>
                    <Button type="submit" className="w-full">
                      Agregar Producto
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedProducts.map((product) => (
                  <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 rounded-md overflow-hidden bg-muted">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div>
                        <p className="font-medium flex items-center gap-2">
                          {product.name}
                          {isProductNew(product.createdDate) && (
                            <Badge variant="outline" className="text-green-600 border-green-300">
                              Nuevo
                            </Badge>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">Stock: {product.stock || 0}</Badge>
                          <Badge variant={product.status === "available" ? "default" : "destructive"}>
                            {product.status === "available" ? "Disponible" : "No Disponible"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div>
                        <p className="text-lg font-bold">Q{product.price.toLocaleString()}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingProduct(product)
                          // Pre-fill media and video files when opening edit dialog
                          setMediaFiles(product.media || [])
                          setVideoFiles(product.videos || [])
                          setIsEditProductOpen(true)
                        }}
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                        <Trash className="h-4 w-4 mr-2" />
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isEditProductOpen} onOpenChange={setIsEditProductOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Producto</DialogTitle>
            <DialogDescription>Modifique la información del producto</DialogDescription>
          </DialogHeader>
          {editingProduct && (
            <form onSubmit={handleEditProduct} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Nombre del Producto</Label>
                  <Input id="edit-name" name="name" defaultValue={editingProduct.name} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-price">Precio (Q)</Label>
                  <Input
                    id="edit-price"
                    name="price"
                    type="number"
                    step="0.01"
                    defaultValue={editingProduct.price}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">Descripción</Label>
                <Textarea id="edit-description" name="description" defaultValue={editingProduct.description} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-category">Categoría</Label>
                  <Select name="category" defaultValue={editingProduct.category} required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consumables">Productos de Consumo</SelectItem>
                      <SelectItem value="equipment">Equipos Nuevos</SelectItem>
                      <SelectItem value="refurbished">Equipos Reacondicionados</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-quantity">Cantidad Disponible</Label>
                  <Input
                    id="edit-quantity"
                    name="quantity"
                    type="number"
                    min="0"
                    defaultValue={editingProduct.stock || 0}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-productCode">Código de Producto</Label>
                  <Input
                    id="edit-productCode"
                    name="productCode"
                    defaultValue={editingProduct.productCode || ""}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-sku">SKU</Label>
                  <Input id="edit-sku" name="sku" defaultValue={editingProduct.sku || ""} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-characteristics">Características (una por línea)</Label>
                <Textarea
                  id="edit-characteristics"
                  name="characteristics"
                  defaultValue={editingProduct.features?.join("\n")}
                  placeholder="Especificación 1&#10;Especificación 2"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-technicalSpecifications">Especificaciones Técnicas</Label>
                <Textarea
                  id="edit-technicalSpecifications"
                  name="technicalSpecifications"
                  defaultValue={editingProduct.technicalSpecifications || ""}
                  placeholder="Especificaciones técnicas aquí"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-usageRecommendations">Recomendaciones de Uso (una por línea)</Label>
                <Textarea
                  id="edit-usageRecommendations"
                  name="usageRecommendations"
                  defaultValue={editingProduct.usageRecommendations?.join("\n")}
                  placeholder="Recomendación 1&#10;Recomendación 2"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-warrantyDescription">Descripción de Garantía</Label>
                <Textarea
                  id="edit-warrantyDescription"
                  name="warrantyDescription"
                  defaultValue={editingProduct.warrantyDescription || ""}
                  placeholder="Descripción de garantía aquí"
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Estado del Producto</Label>
                <Select name="status" defaultValue={editingProduct.status || "available"} required>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Disponible</SelectItem>
                    <SelectItem value="unavailable">No Disponible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-images">Imágenes del Producto (máximo 5)</Label>
                <Input
                  id="edit-images"
                  name="images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleMediaUpload(e, "image")}
                />
                {mediaFiles.length > 0 && (
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {mediaFiles.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative h-20 w-20 rounded-md overflow-hidden border cursor-move hover:opacity-80 group"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer?.setData("imageIndex", idx.toString())
                        }}
                        onDragOver={(e) => {
                          e.preventDefault()
                          e.currentTarget.classList.add("opacity-50")
                        }}
                        onDragLeave={(e) => {
                          e.currentTarget.classList.remove("opacity-50")
                        }}
                        onDrop={(e) => {
                          e.preventDefault()
                          e.currentTarget.classList.remove("opacity-50")
                          const sourceIdx = Number.parseInt(e.dataTransfer?.getData("imageIndex") || "0")
                          const newMediaFiles = [...mediaFiles]
                          ;[newMediaFiles[sourceIdx], newMediaFiles[idx]] = [
                            newMediaFiles[idx],
                            newMediaFiles[sourceIdx],
                          ]
                          setMediaFiles(newMediaFiles)
                        }}
                      >
                        <img
                          src={img || "/placeholder.svg"}
                          alt={`Preview ${idx + 1}`}
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-semibold">Arrastra</span>
                        </div>
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute top-1 right-1 w-5 h-5 rounded-full"
                          onClick={() => removeMediaFile(idx, "image")}
                          aria-label="Eliminar imagen"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  Máximo 5 imágenes de 5MB cada una. Arrastra para reordenar.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-videos">Videos del Producto (máximo 2)</Label>
                <Input
                  id="edit-videos"
                  name="videos"
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={(e) => handleMediaUpload(e, "video")}
                />
                {videoFiles.length > 0 && (
                  <div className="flex gap-2 mt-2">
                    {videoFiles.map((_, idx) => (
                      <div
                        key={idx}
                        className="relative flex items-center space-x-2 p-2 border rounded-md cursor-move hover:opacity-80 group"
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer?.setData("videoIndex", idx.toString())
                        }}
                        onDragOver={(e) => {
                          e.preventDefault()
                          e.currentTarget.classList.add("opacity-50")
                        }}
                        onDragLeave={(e) => {
                          e.currentTarget.classList.remove("opacity-50")
                        }}
                        onDrop={(e) => {
                          e.preventDefault()
                          e.currentTarget.classList.remove("opacity-50")
                          const sourceIdx = Number.parseInt(e.dataTransfer?.getData("videoIndex") || "0")
                          const newVideoFiles = [...videoFiles]
                          ;[newVideoFiles[sourceIdx], newVideoFiles[idx]] = [
                            newVideoFiles[idx],
                            newVideoFiles[sourceIdx],
                          ]
                          setVideoFiles(newVideoFiles)
                        }}
                      >
                        <Badge variant="secondary">Video {idx + 1}</Badge>
                        <span className="text-xs text-muted-foreground group-hover:hidden">Arrastra</span>
                        <Button
                          size="icon"
                          variant="destructive"
                          className="w-5 h-5 rounded-full"
                          onClick={() => removeMediaFile(idx, "video")}
                          aria-label="Eliminar video"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  Máximo 2 videos de 50MB cada uno. Arrastra para reordenar.
                </p>
              </div>
              <Button type="submit" className="w-full">
                Guardar Cambios
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
