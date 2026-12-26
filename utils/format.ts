import { format, parseISO } from "date-fns"
import { BYTES_PER_KB } from "@/constants/documents"

const numberFormatter = new Intl.NumberFormat("en-US")
const sizeFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 })
const SIZE_UNITS = ["B", "KB", "MB", "GB", "TB"] as const

export function formatNumber(value: number) {
  return numberFormatter.format(value)
}

export function formatBytes(bytes: number) {
  if (bytes <= 0) return "0 B"
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(BYTES_PER_KB)),
    SIZE_UNITS.length - 1,
  )
  return `${sizeFormatter.format(bytes / BYTES_PER_KB ** exponent)} ${SIZE_UNITS[exponent]}`
}

export function formatDate(isoDate: string, pattern = "MMM d, yyyy") {
  return format(parseISO(isoDate), pattern)
}

export function calculatePercentage(value: number, total: number) {
  return total > 0 ? Math.round((value / total) * 100) : 0
}

export function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")
}

export function getFirstName(name: string) {
  return name.trim().split(/\s+/)[0] ?? ""
}
