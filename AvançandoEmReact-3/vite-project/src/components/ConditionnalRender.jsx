import { useState } from "react"

const ConditionnalRender = () => {
    const [x] = useState(false)

    const[name, setName] = useState("matheus");

  return (
    <div>
      <h1>Isso será exibido ?</h1>
      {x && <p>Se X for true, sim!</p>}
      {!x && <p>Agora x é falso</p>}

    <h1>If ternario</h1>
      {name === "João" ? (
        <div>
            <p>O nome é joao</p>
        </div>
      ) : (
        <div>
            <p>Nome não encontrado</p>
        </div>
      )}
      <button onClick={() => setName("João")}>Clica aqui</button>

    </div>
  )
}

export default ConditionnalRender
