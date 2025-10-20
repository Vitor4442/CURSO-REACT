import { useState } from 'react'
import './App.css'
import Galaxy from './assets/img2.jpg'
import ConditionnalRender from './components/ConditionnalRender'
import ListRender from './components/ListRender'
import ManageData from './components/ManageData'
import ShowUserName from './components/ShowUserName'
import CarDetails from './components/CarDetails'
import Fragment from './components/Fragment'
import Container from './components/Container'
import ExercutionFunction from './components/ExercutionFunction'
import Message from './components/Message'
import ChangeMessageState from './components/ChangeMessageState'
import UserDetails from './components/UserDetails'

function App() {
  const [userName] = useState("Maria")

  const cars = [
    {id: 1, brand: "Ferrari", color: "Amarela", newCar: true, km: 0},
    {id: 2, brand: "Tesla", color: "Branco", newCar: false, km: 3232},
    {id: 3, brand: "New holland", color: "azul", newCar: true, km: 234}
  ];

  const pessoas = [
    {id:2332, name: 'joao', idade:23, profissao:'Mecanico'},
    {id:232, name: 'jose', idade:32, profissao:'Vendedor'},
    {id:233, name: 'Claudia', idade:32, profissao:'Gerente'}
  ]

  function showMensagem(){
    console.log("Evento do componente pai")
  }

  const [message, setMessage] = useState("")

  const handleMessage = (msg) => {
    setMessage(msg)
  }

  return (  
      <div>
        {/* imagem em public */}
        <div>
          <img src="/img1.jpg" alt="Paisagem" />
        </div>
        <div>
          <img src={Galaxy} alt="Paisagem2" />
        </div>
       <h1>Avançado em react</h1>
        <ManageData/>
        <ListRender/>
        <ConditionnalRender/>
        {/* props */}
        <ShowUserName name={userName}/>
        {/* Destructuring */}
        <CarDetails brand = "Ferrari" km={2332} color ="azul" newCar={false}/>
        {/* Reaproveitando */}
        <CarDetails brand = "Ford" km={0} color ="vermelha" newCar={true}/>
        <CarDetails brand = "fiat" km={320} color ="branco" newCar={false}/>
        <CarDetails brand = "monza" km={34343430} color ="preto" newCar={false}/>
        {/* loop em array de objeto */}
        {cars.map((car) => (
          <CarDetails key={car.id} brand={car.brand} color={car.color} km={car.km} newCar={car.newCar}/>
        ))}
        {/* Fragment */}
        <Fragment propFragment="teste"/>
        {/* children */}
        <Container myValue = "teste">
          <p>Este é o conteudo</p>
        </Container>
        {/* executar função */}
        <ExercutionFunction myFunction={showMensagem}/>
        {/* state lift */}
        <Message msg={message}/>
        <ChangeMessageState handleMessage={handleMessage}/>
        {/*desafio*/}
        {pessoas.map((pessoa) => (
          <UserDetails key = {pessoa.id} name={pessoa.name} idade={pessoa.idade} profissao={pessoa.profissao}/>
        ))}
      </div>
      
  )
}

export default App
