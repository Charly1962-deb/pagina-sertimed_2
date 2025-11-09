"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Search, Menu, X, ShoppingCart, Home, Wrench, Package, Stethoscope, RefreshCw, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/lib/cart-context"
import { Badge } from "@/components/ui/badge"
import { CurrencySelector } from "@/components/currency-selector"

export function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const { itemCount } = useCart()
  const pathname = usePathname()

  const navLinks = [
    { href: "/", label: "Inicio", icon: Home },
    { href: "/servicios", label: "Servicios", icon: Wrench },
    { href: "/productos-consumo", label: "Productos", icon: Package },
    { href: "/equipos", label: "Equipos", icon: Stethoscope },
    { href: "/equipos-reacondicionados", label: "Reacondicionados", icon: RefreshCw },
    { href: "/contacto", label: "Contacto", icon: Mail },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    // Check for exact match first, then startsWith for child routes
    if (pathname === href) return true
    // For /equipos-reacondicionados, don't match /equipos
    if (href === "/equipos" && pathname?.startsWith("/equipos-reacondicionados")) {
      return false
    }
    return pathname?.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12">
              <Image src="/images/design-mode/logoST1(2).png" alt="SertiMed Logo" fill className="object-contain" />
            </div>
            <div className="relative h-8 w-32">
              <Image src="/images/design-mode/SERTIMED3(2).png" alt="SERTIMED" fill className="object-contain" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors relative pb-1 ${
                    active ? "text-primary" : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                  {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <CurrencySelector />
            </div>

            {/* Search */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="hidden md:flex"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Link href="/carrito">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => {
                    const Icon = link.icon
                    const active = isActive(link.href)
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center gap-3 text-lg font-medium transition-colors px-3 py-2 rounded-lg ${
                          active ? "text-primary bg-primary/10" : "text-foreground/80 hover:text-primary hover:bg-muted"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                      </Link>
                    )
                  })}
                  <div className="border-t pt-4 mt-4 flex flex-col gap-4">
                    <div className="px-3">
                      <CurrencySelector />
                    </div>
                    <Button
                      variant="outline"
                      className="mx-3 bg-transparent"
                      onClick={() => setIsSearchOpen(!isSearchOpen)}
                    >
                      <Search className="h-4 w-4 mr-2" />
                      Buscar
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-in slide-in-from-top-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar productos, equipos, servicios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
                onClick={() => setIsSearchOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
