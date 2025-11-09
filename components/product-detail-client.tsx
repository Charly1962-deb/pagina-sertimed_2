"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { ShoppingCart, Minus, Plus, ChevronLeft, Package, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import type { Product } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useCurrency } from "@/lib/currency-context"
import { getProducts } from "@/lib/data-manager"
import { toast } from "react-toastify"

interface ProductDetailClientProps {
  product: Product
}

export function ProductDetailClient({ product: initialProduct }: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(0)
  const [product, setProduct] = useState(initialProduct)
  const [quantityInput, setQuantityInput] = useState("0")
  const { addItem } = useCart()
  const { convertPrice, currency } = useCurrency()

  useEffect(() => {
    const updateStock = () => {
      const products = getProducts()
      const updatedProduct = products.find((p) => p.id === initialProduct.id)
      if (updatedProduct) {
        setProduct(updatedProduct)
      }
    }

    updateStock()
    window.addEventListener("storage", updateStock)
    return () => window.removeEventListener("storage", updateStock)
  }, [initialProduct.id])

  const handleAddToCart = () => {
    if (quantity <= 0) {
      toast.error("Por favor selecciona una cantidad")
      return
    }
    if (quantity > product.stock) return

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      })
    }
  }

  const handleQuantityInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuantityInput(value)
    const num = Number.parseInt(value) || 0
    if (num >= 0 && num <= product.stock) {
      setQuantity(num)
    }
  }

  const getCategoryName = () => {
    switch (product.category) {
      case "consumables":
        return "Productos de Consumo"
      case "equipment":
        return "Equipos Nuevos"
      case "refurbished":
        return "Equipos Reacondicionados"
      default:
        return ""
    }
  }

  const mediaItems = [
    ...(product.videos && product.videos.length > 0 ? product.videos.map((v) => ({ type: "video", src: v })) : []),
    ...(product.media && product.media.length > 0
      ? product.media.map((i) => ({ type: "image", src: i }))
      : [{ type: "image", src: product.image }]),
  ]

  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % mediaItems.length)
  }

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
  }

  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8 overflow-x-auto px-2 sm:px-0">
        <Link href="/" className="hover:text-primary transition-colors whitespace-nowrap">
          Inicio
        </Link>
        <span className="hidden sm:inline">/</span>
        <Link
          href={
            product.category === "consumables"
              ? "/productos-consumo"
              : product.category === "equipment"
                ? "/equipos"
                : "/equipos-reacondicionados"
          }
          className="hover:text-primary transition-colors whitespace-nowrap hidden sm:inline"
        >
          {getCategoryName()}
        </Link>
        <span className="hidden sm:inline">/</span>
        <span className="text-foreground whitespace-nowrap text-xs truncate">{product.name}</span>
      </div>

      <Button variant="ghost" asChild className="mb-4 sm:mb-6 -ml-2 sm:-ml-4 text-xs sm:text-base">
        <Link
          href={
            product.category === "consumables"
              ? "/productos-consumo"
              : product.category === "equipment"
                ? "/equipos"
                : "/equipos-reacondicionados"
          }
        >
          <ChevronLeft className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          Volver
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
        {/* Product Media Gallery - Full width responsive */}
        <div className="space-y-3 sm:space-y-4">
          <div className="relative w-full bg-muted rounded-lg overflow-hidden group">
            <div className="aspect-square sm:aspect-square relative">
              {mediaItems[currentMediaIndex]?.type === "video" ? (
                <video
                  src={mediaItems[currentMediaIndex]?.src}
                  controls
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <Image
                  src={mediaItems[currentMediaIndex]?.src || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain group-hover:scale-110 transition-transform duration-300 cursor-zoom-in"
                />
              )}
            </div>

            {product.stock === 0 && (
              <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 text-xs sm:text-sm" variant="destructive">
                Agotado
              </Badge>
            )}
            {product.stock > 0 && product.stock <= 5 && (
              <Badge className="absolute top-2 sm:top-4 left-2 sm:left-4 text-xs sm:text-sm bg-orange-500">
                Pocas Unidades
              </Badge>
            )}

            {mediaItems.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10"
                  onClick={prevMedia}
                >
                  <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10"
                  onClick={nextMedia}
                >
                  <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Thumbnail navigation - scrollable on mobile */}
          {mediaItems.length > 1 && (
            <div className="grid grid-cols-5 gap-1 sm:gap-2 overflow-x-auto pb-2 sm:pb-0">
              {mediaItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentMediaIndex(idx)}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 flex-shrink-0 ${
                    idx === currentMediaIndex ? "border-primary" : "border-transparent"
                  }`}
                >
                  {item.type === "video" ? (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white text-xs">
                      ▶
                    </div>
                  ) : (
                    <Image
                      src={item.src || "/placeholder.svg"}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info - Responsive padding */}
        <div className="px-2 sm:px-0">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <Badge variant="outline" className="text-xs sm:text-sm">
              {getCategoryName()}
            </Badge>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 text-balance">{product.name}</h1>

          <p className="text-2xl sm:text-3xl font-bold text-primary mb-4 sm:mb-6">
            {currency === "Q" &&
              `Q${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            {currency === "$" &&
              `$${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            {currency === "L" &&
              `L${convertPrice(product.price).toLocaleString("es-GT", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </p>

          <div className="flex items-center gap-2 mb-3 sm:mb-4 text-sm">
            <Package className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            <span className="font-medium text-xs sm:text-sm">
              {product.stock > 0 ? (
                <span className="text-green-600">
                  {product.stock} {product.stock === 1 ? "unidad disponible" : "unidades disponibles"}
                </span>
              ) : (
                <span className="text-red-600">Sin stock</span>
              )}
            </span>
          </div>

          <p className="text-sm sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">{product.description}</p>

          <Separator className="my-4 sm:my-6" />

          {/* Quantity selector - Better mobile layout */}
          <div className="mb-6">
            <label className="text-xs sm:text-sm font-medium mb-2 sm:mb-3 block">Cantidad</label>
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newQty = Math.max(0, quantity - 1)
                  setQuantity(newQty)
                  setQuantityInput(newQty.toString())
                }}
                disabled={product.stock === 0}
                className="h-8 w-8 sm:h-10 sm:w-10"
              >
                <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
              <Input
                type="number"
                min="0"
                max={product.stock}
                value={quantityInput}
                onChange={handleQuantityInputChange}
                className="w-16 sm:w-20 text-center text-lg sm:text-xl font-semibold"
                disabled={product.stock === 0}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  const newQty = Math.min(product.stock, quantity + 1)
                  setQuantity(newQty)
                  setQuantityInput(newQty.toString())
                }}
                disabled={product.stock === 0}
                className="h-8 w-8 sm:h-10 sm:w-10"
              >
                <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
              </Button>
            </div>
            {quantity > product.stock && product.stock > 0 && (
              <p className="text-xs sm:text-sm text-orange-600 mt-2">
                Solo hay {product.stock} {product.stock === 1 ? "unidad disponible" : "unidades disponibles"}
              </p>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || quantity === 0}
            size="lg"
            className="w-full mb-4 text-sm sm:text-base py-4 sm:py-6"
          >
            <ShoppingCart className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
            {product.stock > 0 ? "Agregar al Carrito" : "No Disponible"}
          </Button>
        </div>
      </div>

      {/* Additional Information Tabs - Responsive */}
      <div className="mt-8 sm:mt-16 px-2 sm:px-0">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3 text-xs sm:text-base">
            <TabsTrigger value="description">Descripción</TabsTrigger>
            <TabsTrigger value="specs">Especificaciones</TabsTrigger>
            <TabsTrigger value="warranty">Garantía</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-4 sm:mt-6">
            <Card>
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Descripción Detallada</h3>
                <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">{product.description}</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specs" className="mt-4 sm:mt-6">
            <Card>
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Especificaciones Técnicas</h3>
                <div className="space-y-2 sm:space-y-3 text-xs sm:text-base">
                  <div className="flex justify-between py-2 border-b">
                    <span className="font-medium">SKU</span>
                    <span className="text-muted-foreground">{product.sku || product.productCode || "---"}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="font-medium">Categoría</span>
                    <span className="text-muted-foreground">{getCategoryName()}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="font-medium">Disponibilidad</span>
                    <span className="text-muted-foreground">{product.stock > 0 ? "En Stock" : "Agotado"}</span>
                  </div>
                  {product.specifications && product.specifications.length > 0 ? (
                    product.specifications.map((spec, idx) => (
                      <div key={idx} className="flex justify-between py-2 border-b">
                        <span className="font-medium">Especificación</span>
                        <span className="text-muted-foreground text-right">{spec}</span>
                      </div>
                    ))
                  ) : (
                    <div className="flex justify-between py-2 border-b">
                      <span className="font-medium">Especificaciones</span>
                      <span className="text-muted-foreground">---</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="warranty" className="mt-4 sm:mt-6">
            <Card>
              <CardContent className="p-3 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Información de Garantía</h3>
                <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
                  {product.warranty || "---"}
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
