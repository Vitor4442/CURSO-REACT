import { useState } from 'react';
import './App.css'
import MyComponent from './components/MyComponent'
import Title from './components/Title';

function App() {
  const n = 12;
  const [name] = useState("Matheus");

  const redTitle = true;
  return (
      <div>
        {/* CSS GLOBAL */}
        <h1>React com CSS</h1>
        {/* CSS COMPONENTE */}
        <MyComponent/>
        <p>Este paragrafo é do  app.jsx</p>
        {/* CSS inline */}
        <p style={{color:"blue", background:"black", padding:'20px', borderTop:'2px solid red'}}>Este elemento  foi estilizado de forma inline </p>
        {/* CSS inlineDinamico */}
        <h2 style={n < 10 ? {color:"red"} :{color:"pink"} }>
          CSS DINAMICO</h2>
        <h2 style={name === "Matheus" ? {color:"green", backgroundColor:"#000"} : null }>
       Teste nome</h2>
       {/* CSS Dinamico */}
       <h2 className={redTitle ? "red-title" : "title"}>Esse titulo vai ter classe dinamica</h2>
       {/* CSS Modules */}
      <Title/>
      </div>
      
  )
}
export default App
