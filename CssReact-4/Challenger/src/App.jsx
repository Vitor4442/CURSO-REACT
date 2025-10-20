import './App.css'
import CarDetails from './components/CarDetails'


function App() {
  
  return (
      <div>
        <h1>Modelos de Carros</h1>
        <p style={{color: "red", fontSize: "23px"}}>Aproveite as ofertas!!!</p>
        <div className='carContainer'>
        <CarDetails/>
       </div>
      </div>
  ) 
}

export default App
