export type RoomType = 'standard' | 'deluxe' | 'suite'

export const ROOM_TYPES: { key: RoomType; label: string; multiplier: number; capacity: number }[] = [
  { key: 'standard', label: 'Standart otaq', multiplier: 1, capacity: 2 },
  { key: 'deluxe', label: 'Deluxe otaq', multiplier: 1.35, capacity: 3 },
  { key: 'suite', label: 'Suite', multiplier: 1.8, capacity: 4 },
]

export const roomByKey = (key: string) => ROOM_TYPES.find((room) => room.key === key) ?? ROOM_TYPES[0]

export function nightsBetween(checkIn: Date, checkOut: Date) {
  const day = 24 * 60 * 60 * 1000
  return Math.round((checkOut.getTime() - checkIn.getTime()) / day)
}

/** Price per night is for one room; extra guests add rooms, not beds. */
export function hotelTotal(price: number, nights: number, guests: number, roomType: string) {
  const room = roomByKey(roomType)
  const rooms = Math.max(1, Math.ceil(guests / room.capacity))
  return { rooms, total: Math.round(price * nights * rooms * room.multiplier) }
}
