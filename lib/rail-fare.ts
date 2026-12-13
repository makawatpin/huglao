import { fares, labels } from "@/data/rail"

export function trainNumber(id: string) {
  return id.split("/")[0].trim().toUpperCase()
}

export function confirmBusiness(id: string) {
  return ["C95", "C96"].includes(trainNumber(id))
}

export function referenceFare(route: number, reverse: boolean, id: string, seat: string) {
  if (reverse || (seat === "C ชั้นธุรกิจ" && confirmBusiness(id))) return null
  const value = fares[route]?.[1][labels.indexOf(seat)]
  return value > 0 ? value : null
}
