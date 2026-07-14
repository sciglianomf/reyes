export interface SeatPosition {
  top: string
  left: string
}

/**
 * Posición de un asiento en un círculo, en porcentaje relativo al contenedor.
 * seatIndex 0 arranca arriba (12 en punto) y avanza en sentido horario.
 */
export function getSeatPosition(seatIndex: number, total: number, radiusPercent = 42): SeatPosition {
  const angle = (360 / total) * seatIndex - 90
  const radians = (angle * Math.PI) / 180
  const top = 50 + radiusPercent * Math.sin(radians)
  const left = 50 + radiusPercent * Math.cos(radians)
  return { top: `${top}%`, left: `${left}%` }
}
