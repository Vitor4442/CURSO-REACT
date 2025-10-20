import './App.css'
import Myform from './assets/components/Myform'

function App() {

  return (
      <div>
       <h2>Forms</h2>
       <Myform user={{name: "Josias", email: "josias@gmail.com", bio:"Eu sou advogado", role:"admin"}}/>
      </div>
  )
}

export default App
