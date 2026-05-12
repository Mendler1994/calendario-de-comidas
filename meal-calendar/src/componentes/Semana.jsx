function Semana({
  titulo,
  semana,
  compacta = false,
}) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "16px",
        marginBottom: "20px",
        borderRadius: "12px",
      }}
    >
      <h2>{titulo}</h2>

      {semana.map((item) => (
        <div
          key={`${item.fecha}-${item.comida}`}
          style={{
            marginBottom: compacta
              ? "6px"
              : "16px",
          }}
        >
          <strong>
            {item.nombreDia} -{" "}
            {item.fecha}
          </strong>

          <p
            style={{
              fontSize: compacta
                ? "14px"
                : "22px",

              margin: 0,
            }}
          >
            {item.comida}
          </p>

          {!compacta && (
            <small>
              {item.categoria}
            </small>
          )}
        </div>
      ))}
    </div>
  )
}

export default Semana