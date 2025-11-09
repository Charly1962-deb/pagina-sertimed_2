"use client"

import { useEffect, useState } from "react"
import { getEquipmentProducts, type Product } from "@/lib/products-data"
import { ProductCard } from "@/components/product-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function EquiposPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const loadProducts = () => {
      const equipment = getEquipmentProducts()
      setProducts(equipment)
    }

    loadProducts()

    const handleStorageChange = () => loadProducts()
    window.addEventListener("storage", handleStorageChange)

    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const esteticaProducts = products.filter((p) => p.subcategory === "estetica")
  const fisioterapiaProducts = products.filter((p) => p.subcategory === "fisioterapia")

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Equipos Médicos Nuevos</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          Equipos médicos y estéticos de última generación. Todos nuestros equipos incluyen garantía del fabricante,
          capacitación y soporte técnico especializado.
        </p>
      </div>

      {/* Products by Category */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full max-w-xl mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="estetica">Medicina Estética</TabsTrigger>
          <TabsTrigger value="fisioterapia">Fisioterapia</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="estetica">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {esteticaProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fisioterapia">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {fisioterapiaProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
