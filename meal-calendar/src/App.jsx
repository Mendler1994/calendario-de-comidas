import { useEffect, useState } from "react"

import Semana from "./componentes/Semana"

import { generarMes } from "./logica/generarMes"

function App() {
  const [semanas, setSemanas] =
    useState([])

  const [
    mostrarFuturas,
    setMostrarFuturas,
  ] = useState(false)

  const [
    mostrarAnterior,
    setMostrarAnterior,
  ] = useState(false)

  // CARGAR LOCALSTORAGE

  useEffect(() => {
    const calendarioGuardado =
      localStorage.getItem(
        "calendarioComidas"
      )

    if (calendarioGuardado) {
      setSemanas(
        JSON.parse(calendarioGuardado)
      )
    } else {
      const nuevoCalendario =
        generarMes()

      setSemanas(nuevoCalendario)

      localStorage.setItem(
        "calendarioComidas",
        JSON.stringify(
          nuevoCalendario
        )
      )
    }
  }, [])

  // EVITAR ERROR INICIAL

  if (semanas.length === 0) {
    return <h1>Cargando...</h1>
  }

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>
        Calendario de comidas
      </h1>

      {/* BOTÓN SEMANA ANTERIOR */}

      <button
        onClick={() =>
          setMostrarAnterior(
            !mostrarAnterior
          )
        }
        style={{
          marginBottom: "20px",
        }}
      >
        {mostrarAnterior
          ? "Ocultar semana anterior"
          : "Ver semana anterior"}
      </button>

      {/* SEMANA ANTERIOR */}

      {mostrarAnterior && (
        <Semana
          titulo="Semana anterior"
          semana={semanas[0].dias}
          compacta
        />
      )}

      {/* SEMANA ACTUAL */}

      <Semana
        titulo="Semana actual"
        semana={semanas[1].dias}
      />

      {/* BOTÓN FUTURAS */}

      <button
        onClick={() =>
          setMostrarFuturas(
            !mostrarFuturas
          )
        }
        style={{
          marginTop: "20px",
          marginBottom: "20px",
        }}
      >
        {mostrarFuturas
          ? "Ocultar próximas semanas"
          : "Ver próximas semanas"}
      </button>

      {/* FUTURAS */}

        {mostrarFuturas && (
          <>
            <Semana
              titulo="Próxima semana"
              semana={semanas[2].dias}
              compacta
            />

            <Semana
              titulo="Semana 3"
              semana={semanas[3].dias}
              compacta
            />

            <Semana
              titulo="Semana 4"
              semana={semanas[4].dias}
              compacta
            />
          </>
        )}
    </div>
  )
}

export default App