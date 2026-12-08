export type RoomType = 'standard' | 'deluxe' | 'suite'

export const ROOM_TYPES: { key: RoomType; label: string; multiplier: number; capacity: number }[] = [
  { key: 'standard', label: 'Standart otaq', multiplier: 1, capacity: 2 },
  { key: 'deluxe', label: 'Deluxe otaq', multiplier: 1.35, capacity: 3 },
  { key: 'suite', label: 'Suite', multiplier: 1.8, capacity: 4 },
]

export const roomByKey = (key: string) => ROOM_TYPES.find((room) => room.key === key) ?? ROOM_TYPES[0]

export function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0
  const night = 24 * 60 * 60 * 1000
  return Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / night)
}

/** Same formula as the server: price per room per night, extra guests add rooms. */
export function hotelQuote(price: number, nights: number, guests: number, roomType: string) {
  const room = roomByKey(roomType)
  const rooms = Math.max(1, Math.ceil(guests / room.capacity))
  return { rooms, total: Math.round(price * Math.max(0, nights) * rooms * room.multiplier) }
}

export function addDays(iso: string, days: number) {
  const date = new Date(iso)
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}
