"use client"

import { useEffect, useState } from "react"
import { getRefurbishedProducts, type Product } from "@/lib/products-data"
import { ProductCard } from "@/components/product-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function EquiposReacondicionadosPage() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    const loadProducts = () => {
      const refurbished = getRefurbishedProducts()
      setProducts(refurbished)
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
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Equipos Reacondicionados</h1>
        <p className="text-lg text-muted-foreground text-pretty">
          Equipos médicos reacondicionados con garantía. Cada equipo pasa por un riguroso proceso de revisión,
          reparación y certificación para garantizar su óptimo funcionamiento.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-2">Garantía Incluida</h3>
            <p className="text-sm text-muted-foreground">Todos los equipos incluyen garantía de 6 meses</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-2">Revisión Completa</h3>
            <p className="text-sm text-muted-foreground">Proceso exhaustivo de inspección y reparación</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold mb-2">Ahorro Significativo</h3>
            <p className="text-sm text-muted-foreground">Hasta 50% menos que equipos nuevos</p>
          </CardContent>
        </Card>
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
