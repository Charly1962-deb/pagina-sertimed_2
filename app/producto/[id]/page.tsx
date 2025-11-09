"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { getAllProducts, type Product } from "@/lib/products-data"
import { ProductDetailClient } from "@/components/product-detail-client"
import { ProductCard } from "@/components/product-card"

export default function ProductPage() {
  const params = useParams()
  const id = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    console.log("[v0] Loading product with ID:", id)
    const allProducts = getAllProducts()
    console.log("[v0] Total products available:", allProducts.length)
    const foundProduct = allProducts.find((p) => p.id === id)

    if (!foundProduct) {
      console.log("[v0] Product not found with ID:", id)
      setLoading(false)
      setProduct(null)
      return
    }

    console.log("[v0] Product found:", foundProduct.name)
    setProduct(foundProduct)

    const related = allProducts
      .filter((p) => p.category === foundProduct.category && p.id !== foundProduct.id)
      .slice(0, 4)
    setRelatedProducts(related)
    setLoading(false)

    const handleStorageChange = () => {
      console.log("[v0] Storage changed, reloading products")
      const updatedProducts = getAllProducts()
      const updatedProduct = updatedProducts.find((p) => p.id === id)
      if (updatedProduct) {
        setProduct(updatedProduct)
        const updatedRelated = updatedProducts
          .filter((p) => p.category === updatedProduct.category && p.id !== updatedProduct.id)
          .slice(0, 4)
        setRelatedProducts(updatedRelated)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("productsUpdated", handleStorageChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("productsUpdated", handleStorageChange)
    }
  }, [id])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Cargando producto...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Producto no encontrado</h1>
            <p className="text-muted-foreground mb-8">El producto que buscas no existe o ha sido eliminado.</p>
            <Button asChild>
              <Link href="/productos-consumo">Ver Productos</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <ProductDetailClient product={product} />

      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8">Productos Relacionados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
