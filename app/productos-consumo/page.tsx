"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getConsumableProducts, type Product } from "@/lib/products-data"
import { ProductCard } from "@/components/product-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductosConsumoPage() {
  const [products, setProducts] = useState<Product[]>([])
  const router = useRouter()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    // Load products from localStorage
    const loadProducts = () => {
      const consumables = getConsumableProducts()
      setProducts(consumables)
    }

    loadProducts()

    // Listen for storage changes to update products in real-time
    const handleStorageChange = () => loadProducts()
    window.addEventListener("storage", handleStorageChange)

    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const fisioterapiaProducts = products.filter((p) => p.subcategory === "fisioterapia")
  const esteticaProducts = products.filter((p) => p.subcategory === "estetica")
  const generalProducts = products.filter((p) => p.subcategory === "general")

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 text-balance">Productos de Consumo</h1>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground text-pretty">
          Consumibles de alta calidad para equipos médicos y estéticos. Todos nuestros productos cumplen con los
          estándares de calidad más exigentes.
        </p>
      </div>

      {/* Products by Category */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-6 md:mb-8 text-xs md:text-sm">
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="fisioterapia">Fisio</TabsTrigger>
          <TabsTrigger value="estetica">Estética</TabsTrigger>
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fisioterapia">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
            {fisioterapiaProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="estetica">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
            {esteticaProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="general">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4 lg:gap-6">
            {generalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
