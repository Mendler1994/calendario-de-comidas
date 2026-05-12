import { generarSemana } from "./generarSemana"

import {
  obtenerLunesActual,
  sumarDias,
} from "../utilidades/fechas"

export function generarMes() {
  const semanas = []

  let historialCategorias = {}

  // EMPIEZA EN LA SEMANA ANTERIOR

  let fechaActual = sumarDias(
    obtenerLunesActual(),
    -7
  )

  // GENERA:
  // semana pasada
  // semana actual
  // próxima
  // futuras

  for (let i = -1; i < 4; i++) {
    const resultado =
      generarSemana(
        fechaActual,
        historialCategorias
      )

    semanas.push({
      fechaInicio:
        resultado.fechaInicio,

      dias: resultado.dias,
    })

    historialCategorias =
      resultado.categoriasUsadas

    // AVANZA 7 DÍAS

    fechaActual =
      sumarDias(fechaActual, 7)
  }

  return semanas
}