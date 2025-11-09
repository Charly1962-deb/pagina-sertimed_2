"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useCurrency } from "@/lib/currency-context"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { convertPrice, currency } = useCurrency()

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  const isNew = () => {
    if (!product.createdAt) return false
    const createdDate = new Date(product.createdAt)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    return createdDate > thirtyDaysAgo
  }

  const displayImage = product.media && product.media.length > 0 ? product.media[0] : product.image

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/producto/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={displayImage || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {isNew() && <Badge className="absolute top-2 right-2 bg-green-500">Nuevo</Badge>}
          {product.featured && (
            <Badge className="absolute top-2 left-2" variant="default">
              Destacado
            </Badge>
          )}
          {!product.inStock && (
            <Badge className="absolute top-2 left-2" variant="destructive">
              Agotado
            </Badge>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <Link href={`/producto/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
        <p className="text-2xl font-bold text-primary">
          {currency === "Q" &&
            `Q${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          {currency === "$" &&
            `$${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          {currency === "L" &&
            `L${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={handleAddToCart} disabled={!product.inStock} className="w-full" size="lg">
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.inStock ? "Agregar al Carrito" : "No Disponible"}
        </Button>
      </CardFooter>
    </Card>
  )
}
