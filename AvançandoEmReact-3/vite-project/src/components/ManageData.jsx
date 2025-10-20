import { useState } from "react"

const ManageData = () => {
    const[number, setNumber] = useState(15);
  return (
    <div>
      <p>Valor: {number}</p>
      <button onClick={() => setNumber(23)}>Mudar o state</button>
    </div>
  )
}

export default ManageData
