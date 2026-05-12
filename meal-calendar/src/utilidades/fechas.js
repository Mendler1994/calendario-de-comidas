const nombresDias = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
]

export function obtenerLunesActual() {
  const hoy = new Date()

  const dia = hoy.getDay()

  const diferencia =
    dia === 0 ? -6 : 1 - dia

  hoy.setDate(hoy.getDate() + diferencia)

  hoy.setHours(0, 0, 0, 0)

  return hoy
}

export function sumarDias(fecha, dias) {
  const nuevaFecha = new Date(fecha)

  nuevaFecha.setDate(
    nuevaFecha.getDate() + dias
  )

  return nuevaFecha
}

export function formatearFecha(fecha) {
  return fecha.toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
  })
}

export function obtenerNombreDia(fecha) {
  return nombresDias[fecha.getDay()]
}