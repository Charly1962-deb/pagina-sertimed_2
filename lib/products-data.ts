import { getProducts, initializeProducts, type Product as DataProduct } from "./data-manager"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  subcategory?: string
  inStock: boolean
  featured?: boolean
  stock: number
  features?: string[]
  specifications?: { label: string; value: string }[]
  usageRecommendations?: string[]
  warranty?: string
}

const defaultConsumableProducts: DataProduct[] = [
  {
    id: "cons-001",
    name: "Cartuchos Microagujas Dermapen",
    description: "Cartuchos estériles desechables con microagujas para tratamientos de rejuvenecimiento facial",
    price: 450,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.37.29%20PM-0nZrKCmI1Fv5Uwns508BmZt0harmMk.jpeg",
    category: "consumables",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 50,
    features: ["Estériles", "Desechables", "Compatible con Dermapen"],
    specifications: [
      { label: "Tipo", value: "Cartuchos microagujas" },
      { label: "Uso", value: "Rejuvenecimiento facial" },
    ],
    usageRecommendations: ["Usar en piel limpia", "Desechar después de cada uso"],
  },
  {
    id: "cons-002",
    name: "Membranas Criolipólisis",
    description: "Membranas anticongelantes desechables para tratamientos de criolipólisis",
    price: 280,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.23%20PM-heWH2oQi8GcNnJvgBMJsduH91eDvGs.jpeg",
    category: "consumables",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 100,
    features: ["Anticongelantes", "Desechables", "Protección de piel"],
    specifications: [
      { label: "Tipo", value: "Membranas protectoras" },
      { label: "Uso", value: "Criolipólisis" },
    ],
    usageRecommendations: ["Aplicar antes del tratamiento", "Usar una por sesión"],
  },
  {
    id: "cons-003",
    name: "Almohadillas Cavitación",
    description: "Almohadillas de gel conductor para tratamientos de cavitación ultrasónica",
    price: 320,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.33%20PM-15WqutuoeqNlH1q4gEvshCbi0t2VMO.jpeg",
    category: "consumables",
    subcategory: "estetica",
    inStock: true,
    stock: 75,
    features: ["Gel conductor", "Reutilizables", "Alta conductividad"],
    specifications: [
      { label: "Tipo", value: "Almohadillas conductoras" },
      { label: "Uso", value: "Cavitación" },
    ],
    usageRecommendations: ["Limpiar después de cada uso", "Almacenar en lugar fresco"],
  },
  {
    id: "cons-004",
    name: "Soporte Brazo Láser",
    description: "Soporte articulado para brazos de equipos láser y luz pulsada",
    price: 180,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D_NQ_NP_750007-MLM83155404442_032025-O-UxL9n2KL40mbXw2Qx61f5gAzE14Gl3.webp",
    category: "consumables",
    subcategory: "estetica",
    inStock: true,
    stock: 30,
    features: ["Articulado", "Resistente", "Fácil instalación"],
    specifications: [
      { label: "Material", value: "Plástico reforzado" },
      { label: "Compatibilidad", value: "Universal" },
    ],
    usageRecommendations: ["Instalar según manual", "Verificar estabilidad"],
  },
  {
    id: "cons-005",
    name: "Gel Conductor Ultrasonido 5L",
    description: "Gel conductor de alta calidad para equipos de ultrasonido y terapia",
    price: 450,
    image: "/placeholder.svg?height=400&width=400",
    category: "consumables",
    subcategory: "fisioterapia",
    inStock: true,
    featured: true,
    stock: 60,
    features: ["5 litros", "Hipoalergénico", "Alta conductividad"],
    specifications: [
      { label: "Volumen", value: "5 litros" },
      { label: "Tipo", value: "Gel conductor" },
    ],
    usageRecommendations: ["Aplicar generosamente", "Cerrar bien después de usar"],
  },
]

const defaultEquipmentProducts: DataProduct[] = [
  {
    id: "equip-001",
    name: "Dermapen Microagujas Profesional",
    description: "Sistema de microagujas con cartuchos intercambiables para rejuvenecimiento facial",
    price: 8500,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.37.29%20PM-0nZrKCmI1Fv5Uwns508BmZt0harmMk.jpeg",
    category: "equipment",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 10,
    features: ["Cartuchos intercambiables", "Velocidad ajustable", "Inalámbrico"],
    specifications: [
      { label: "Velocidad", value: "0-3000 RPM" },
      { label: "Batería", value: "Recargable" },
    ],
    usageRecommendations: ["Esterilizar antes de usar", "Cambiar cartuchos regularmente"],
    warranty: "12 meses",
  },
  {
    id: "equip-002",
    name: "Sistema Criolipólisis Dual",
    description: "Equipo de criolipólisis con 2 aplicadores para reducción de grasa localizada",
    price: 45000,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.23%20PM-heWH2oQi8GcNnJvgBMJsduH91eDvGs.jpeg",
    category: "equipment",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 5,
    features: ["2 aplicadores", "Control de temperatura", "Pantalla táctil"],
    specifications: [
      { label: "Aplicadores", value: "2 simultáneos" },
      { label: "Temperatura", value: "-10°C a 5°C" },
    ],
    usageRecommendations: ["Usar membranas protectoras", "Sesiones de 45-60 minutos"],
    warranty: "12 meses",
  },
  {
    id: "equip-003",
    name: "Cavitación Ultrasónica 40kHz",
    description: "Sistema de cavitación profesional para tratamientos corporales",
    price: 18500,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.33%20PM-15WqutuoeqNlH1q4gEvshCbi0t2VMO.jpeg",
    category: "equipment",
    subcategory: "estetica",
    inStock: true,
    stock: 8,
    features: ["40kHz", "Múltiples cabezales", "Pantalla digital"],
    specifications: [
      { label: "Frecuencia", value: "40kHz" },
      { label: "Potencia", value: "100W" },
    ],
    usageRecommendations: ["Usar gel conductor", "Movimientos circulares"],
    warranty: "12 meses",
  },
  {
    id: "equip-004",
    name: "Láser Diodo 808nm",
    description: "Sistema de depilación láser de diodo con tecnología de enfriamiento",
    price: 52000,
    image: "/placeholder.svg?height=400&width=400",
    category: "equipment",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 3,
    features: ["808nm", "Sistema de enfriamiento", "Pantalla táctil"],
    specifications: [
      { label: "Longitud de onda", value: "808nm" },
      { label: "Potencia", value: "2000W" },
    ],
    usageRecommendations: ["Usar gafas de protección", "Ajustar según tipo de piel"],
    warranty: "12 meses",
  },
  {
    id: "equip-005",
    name: "Radiofrecuencia Multipolar",
    description: "Equipo de radiofrecuencia para tratamientos faciales y corporales",
    price: 28000,
    image: "/placeholder.svg?height=400&width=400",
    category: "equipment",
    subcategory: "estetica",
    inStock: true,
    stock: 6,
    features: ["Multipolar", "Facial y corporal", "Control de temperatura"],
    specifications: [
      { label: "Frecuencia", value: "1MHz" },
      { label: "Modos", value: "Facial y corporal" },
    ],
    usageRecommendations: ["Aplicar gel conductor", "Movimientos lentos"],
    warranty: "12 meses",
  },
]

const defaultRefurbishedProducts: DataProduct[] = [
  {
    id: "reac-001",
    name: "Dermapen Microagujas (Reacondicionado)",
    description: "Sistema de microagujas completamente revisado con 1 año de garantía",
    price: 5800,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.37.29%20PM-0nZrKCmI1Fv5Uwns508BmZt0harmMk.jpeg",
    category: "refurbished",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 7,
    features: ["Completamente revisado", "Garantía 6 meses", "Como nuevo"],
    specifications: [
      { label: "Estado", value: "Reacondicionado" },
      { label: "Garantía", value: "6 meses" },
    ],
    usageRecommendations: ["Esterilizar antes de usar", "Cambiar cartuchos regularmente"],
    warranty: "6 meses",
  },
  {
    id: "reac-002",
    name: "Criolipólisis Profesional (Reacondicionado)",
    description: "Equipo de criolipólisis reacondicionado con membranas nuevas incluidas",
    price: 32000,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.23%20PM-heWH2oQi8GcNnJvgBMJsduH91eDvGs.jpeg",
    category: "refurbished",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 4,
    features: ["Revisado completamente", "Membranas nuevas", "Garantía 6 meses"],
    specifications: [
      { label: "Estado", value: "Reacondicionado" },
      { label: "Garantía", value: "6 meses" },
    ],
    usageRecommendations: ["Usar membranas protectoras", "Sesiones de 45-60 minutos"],
    warranty: "6 meses",
  },
  {
    id: "reac-003",
    name: "Cavitación Ultrasónica (Reacondicionado)",
    description: "Sistema de cavitación completamente revisado y certificado",
    price: 12500,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-22%20at%201.53.33%20PM-15WqutuoeqNlH1q4gEvshCbi0t2VMO.jpeg",
    category: "refurbished",
    subcategory: "estetica",
    inStock: true,
    stock: 5,
    features: ["Certificado", "Revisado", "Garantía 6 meses"],
    specifications: [
      { label: "Estado", value: "Reacondicionado" },
      { label: "Garantía", value: "6 meses" },
    ],
    usageRecommendations: ["Usar gel conductor", "Movimientos circulares"],
    warranty: "6 meses",
  },
  {
    id: "reac-004",
    name: "IPL Fotodepilación (Reacondicionado)",
    description: "Sistema IPL para depilación y rejuvenecimiento con lámpara nueva",
    price: 22000,
    image: "/placeholder.svg?height=400&width=400",
    category: "refurbished",
    subcategory: "estetica",
    inStock: true,
    stock: 3,
    features: ["Lámpara nueva", "Revisado", "Garantía 6 meses"],
    specifications: [
      { label: "Estado", value: "Reacondicionado" },
      { label: "Garantía", value: "6 meses" },
    ],
    usageRecommendations: ["Usar gafas de protección", "Ajustar según tipo de piel"],
    warranty: "6 meses",
  },
  {
    id: "reac-005",
    name: "Láser CO2 Fraccionado (Reacondicionado)",
    description: "Equipo láser CO2 completamente revisado con 1 año de garantía",
    price: 38000,
    image: "/placeholder.svg?height=400&width=400",
    category: "refurbished",
    subcategory: "estetica",
    inStock: true,
    featured: true,
    stock: 2,
    features: ["Completamente revisado", "Garantía 6 meses", "Certificado"],
    specifications: [
      { label: "Estado", value: "Reacondicionado" },
      { label: "Garantía", value: "6 meses" },
    ],
    usageRecommendations: ["Usar gafas de protección", "Seguir protocolos de seguridad"],
    warranty: "6 meses",
  },
]

const defaultProducts = [...defaultConsumableProducts, ...defaultEquipmentProducts, ...defaultRefurbishedProducts]

// Initialize products on first load
if (typeof window !== "undefined") {
  initializeProducts(defaultProducts)
}

export function getConsumableProducts(): Product[] {
  const products = getProducts()
  return products.filter((p) => p.category === "consumables") as Product[]
}

export function getEquipmentProducts(): Product[] {
  const products = getProducts()
  return products.filter((p) => p.category === "equipment") as Product[]
}

export function getRefurbishedProducts(): Product[] {
  const products = getProducts()
  return products.filter((p) => p.category === "refurbished") as Product[]
}

export function getAllProducts(): Product[] {
  return getProducts() as Product[]
}

export const consumableProducts = defaultConsumableProducts as Product[]
export const equipmentProducts = defaultEquipmentProducts as Product[]
export const refurbishedProducts = defaultRefurbishedProducts as Product[]
export const allProducts = defaultProducts as Product[]
export const products = defaultProducts as Product[]
