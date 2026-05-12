import { comidas } from "../datos/comidas"

import {
  sumarDias,
  formatearFecha,
  obtenerNombreDia,
} from "../utilidades/fechas"

const limitesCategorias = {
  carne: 1,
  pollo: 1,
  pasta: 2,
  arroz: 2,
  pescado: 1,
}

function obtenerComidaAleatoria(array) {
  return array[
    Math.floor(Math.random() * array.length)
  ]
}

export function generarSemana(
  fechaInicio,
  historialCategorias = {}
) {
  const semana = []

  const categoriasUsadas = {
    ...historialCategorias,
  }

  for (let i = 0; i < 5; i++) {
    const fecha = sumarDias(fechaInicio, i)

    const nombreDia =
      obtenerNombreDia(fecha)

    let comidasDisponibles = []

    // PRIORIDAD 1
    // DÍA 11 = PANCHITOS

    if (fecha.getDate() === 11) {
      comidasDisponibles = comidas.filter(
        (comida) =>
          comida.nombre === "Panchitos"
      )
    }

    // PRIORIDAD 2
    // DÍA 29 = GNOCCHI

    else if (fecha.getDate() === 29) {
      comidasDisponibles = comidas.filter(
        (comida) =>
          comida.nombre === "Gnocchi"
      )
    }

    // PRIORIDAD 3
    // MARTES = TARTA

    else if (nombreDia === "Martes") {
      comidasDisponibles = comidas.filter(
        (comida) =>
          comida.categoria === "tarta"
      )
    }

    // RESTO DE DÍAS

    else {
      comidasDisponibles = comidas.filter(
        (comida) =>
          comida.categoria !== "tarta" &&
          comida.categoria !== "especial"
      )

      comidasDisponibles =
        comidasDisponibles.filter(
          (comida) => {
            const limite =
              limitesCategorias[
                comida.categoria
              ]

            // SIN LÍMITE
            if (!limite) {
              return true
            }

            const usadas =
              categoriasUsadas[
                comida.categoria
              ] || 0

            return usadas < limite
          }
        )
    }

    const comidaElegida =
      obtenerComidaAleatoria(
        comidasDisponibles
      )

    // CONTADOR DE CATEGORÍAS

    if (
      comidaElegida.categoria !==
      "especial"
    ) {
      categoriasUsadas[
        comidaElegida.categoria
      ] =
        (categoriasUsadas[
          comidaElegida.categoria
        ] || 0) + 1
    }

    semana.push({
      fecha: formatearFecha(fecha),

      nombreDia,

      comida: comidaElegida.nombre,

      categoria:
        comidaElegida.categoria,

      subtipo:
        comidaElegida.subtipo,

      temporada:
        comidaElegida.temporada,
    })
  }

  return {
    fechaInicio:
      fechaInicio.toISOString(),

    dias: semana,

    categoriasUsadas,
  }
}