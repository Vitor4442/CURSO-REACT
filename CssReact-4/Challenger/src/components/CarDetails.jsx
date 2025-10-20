import { useState } from "react"
import Styles from './Car.module.css'

const CarDetails = () => {

    const [cars] = useState([
        {id:223, 
        name:"cadilac", 
        cor: "amarelo", 
        age:1992
        },
         {id:434, 
        name:"camaro", 
        cor: "azul", 
        age:2012
        },
         {id:3232, 
        name:"lancer", 
        cor: "preto", 
        age:2023
        }
    ])

  return (

    <div>
        {cars.map((car)=>(
          <div className={Styles.card}>
            <p>name: {car.name}</p>
            <p>cor: {car.cor}</p>
            <p>Ano: {car.age}</p>
          </div>
        ))}
    </div>

  )
}

export default CarDetails
