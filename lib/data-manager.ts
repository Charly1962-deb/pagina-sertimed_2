// Central data management system using localStorage for persistence

export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: "consumables" | "equipment" | "refurbished"
  description: string
  features: string[]
  specifications: { label: string; value: string }[]
  usageRecommendations: string[]
  stock: number
  warranty?: string
  productCode?: string
  media?: string[]
  videos?: string[]
  sku?: string
  technicalSpecs?: string
  createdAt?: string
  available?: boolean
}

export interface Order {
  id: string
  customerName: string
  customerAddress: string
  customerPhone: string
  items: {
    productId: string
    productName: string
    productCode: string
    quantity: number
    price: number
  }[]
  total: number
  status: "nueva" | "pendiente" | "procesando" | "entregada"
  createdAt: string
  orderNumber?: number
}

export interface ServiceRequest {
  id: string
  customerName: string
  serviceType: string
  equipment: string
  description: string
  status: "nueva" | "pendiente" | "procesando" | "completada"
  createdAt: string
}

// Product Management
export function getProducts(): Product[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem("sertimed-products")
  return data ? JSON.parse(data) : []
}

export function saveProducts(products: Product[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("sertimed-products", JSON.stringify(products))
  // Trigger storage event for cross-tab sync
  window.dispatchEvent(new Event("storage"))
}

export function addProduct(product: Product): void {
  const products = getProducts()
  products.push(product)
  saveProducts(products)
}

export function updateProduct(id: string, updates: Partial<Product>): void {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    saveProducts(products)
  }
}

export function deleteProduct(id: string): void {
  const products = getProducts()
  saveProducts(products.filter((p) => p.id !== id))
}

export function updateProductStock(id: string, quantity: number): void {
  const products = getProducts()
  const product = products.find((p) => p.id === id)
  if (product) {
    product.stock = Math.max(0, product.stock - quantity)
    saveProducts(products)
  }
}

export function isProductNew(product: Product): boolean {
  if (!product.createdAt) return false
  const createdDate = new Date(product.createdAt)
  const now = new Date()
  const daysDiff = (now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
  return daysDiff <= 30
}

export function markProductUnavailable(id: string): void {
  updateProduct(id, { available: false })
}

export function markProductAvailable(id: string): void {
  updateProduct(id, { available: true })
}

// Order Management
export function getOrders(): Order[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem("sertimed-orders")
  return data ? JSON.parse(data) : []
}

export function saveOrders(orders: Order[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("sertimed-orders", JSON.stringify(orders))
  window.dispatchEvent(new Event("storage"))
}

export function addOrder(order: Omit<Order, "id" | "createdAt" | "orderNumber">): Order {
  const orders = getOrders()
  const today = new Date()
  const dateString = `${String(today.getDate()).padStart(2, "0")}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getFullYear()).slice(-2)}`

  const ordersToday = orders.filter((o) => {
    const oDate = new Date(o.createdAt)
    return oDate.toDateString() === today.toDateString()
  })
  const dailySequence = ordersToday.length + 1
  const orderSequence = getNextOrderNumber()

  const orderId = `ORD-${dateString}-SM-${String(orderSequence).padStart(7, "0")}`

  const newOrder: Order = {
    ...order,
    id: orderId,
    createdAt: new Date().toISOString(),
    orderNumber: orderSequence,
  }
  orders.unshift(newOrder)
  saveOrders(orders)

  order.items.forEach((item) => {
    updateProductStock(item.productId, item.quantity)
  })

  return newOrder
}

export function updateOrderStatus(id: string, status: Order["status"]): void {
  const orders = getOrders()
  const order = orders.find((o) => o.id === id)
  if (order) {
    order.status = status
    saveOrders(orders)
  }
}

export function getNextOrderNumber(): number {
  const orders = getOrders()
  if (orders.length === 0) return 1
  const maxNumber = Math.max(...orders.map((o) => o.orderNumber || 0))
  return maxNumber + 1
}

// Service Request Management
export function getServiceRequests(): ServiceRequest[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem("sertimed-services")
  return data ? JSON.parse(data) : []
}

export function saveServiceRequests(requests: ServiceRequest[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("sertimed-services", JSON.stringify(requests))
  window.dispatchEvent(new Event("storage"))
}

export function addServiceRequest(request: Omit<ServiceRequest, "id" | "createdAt">): ServiceRequest {
  const requests = getServiceRequests()
  const newRequest: ServiceRequest = {
    ...request,
    id: `SRV-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  requests.unshift(newRequest)
  saveServiceRequests(requests)
  return newRequest
}

export function updateServiceStatus(id: string, status: ServiceRequest["status"]): void {
  const requests = getServiceRequests()
  const request = requests.find((r) => r.id === id)
  if (request) {
    request.status = status
    saveServiceRequests(requests)
  }
}

// Initialize with default products if empty
export function initializeProducts(defaultProducts: Product[]): void {
  const existing = getProducts()
  if (existing.length === 0) {
    saveProducts(defaultProducts)
  }
}
