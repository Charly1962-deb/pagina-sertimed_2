"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Currency = "GTQ" | "USD" | "HNL"

interface CurrencyContextType {
  currency: Currency
  setCurrency: (currency: Currency) => void
  convertPrice: (price: number) => number
  formatPrice: (price: number) => string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

const CONVERSION_RATES = {
  GTQ: 1,
  USD: 0.15, // 1 GTQ = 0.15 USD (corrected)
  HNL: 3.5, // 1 GTQ = 3.5 HNL
}

const CURRENCY_SYMBOLS = {
  GTQ: "Q",
  USD: "$",
  HNL: "L",
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("GTQ")

  useEffect(() => {
    const saved = localStorage.getItem("sertimed-currency")
    if (saved && (saved === "GTQ" || saved === "USD" || saved === "HNL")) {
      setCurrency(saved as Currency)
    }
  }, [])

  const handleSetCurrency = (newCurrency: Currency) => {
    setCurrency(newCurrency)
    localStorage.setItem("sertimed-currency", newCurrency)
  }

  const convertPrice = (price: number): number => {
    return price * CONVERSION_RATES[currency]
  }

  const formatPrice = (price: number): string => {
    const converted = convertPrice(price)
    return `${CURRENCY_SYMBOLS[currency]}${converted.toFixed(2)}`
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: handleSetCurrency, convertPrice, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (!context) {
    throw new Error("useCurrency must be used within CurrencyProvider")
  }
  return context
}
