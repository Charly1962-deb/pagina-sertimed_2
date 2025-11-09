"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCurrency } from "@/lib/currency-context"

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency()

  return (
    <Select value={currency} onValueChange={(value) => setCurrency(value as "GTQ" | "USD" | "HNL")}>
      <SelectTrigger className="w-[100px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="GTQ">Q (GTQ)</SelectItem>
        <SelectItem value="USD">$ (USD)</SelectItem>
        <SelectItem value="HNL">L (HNL)</SelectItem>
      </SelectContent>
    </Select>
  )
}
