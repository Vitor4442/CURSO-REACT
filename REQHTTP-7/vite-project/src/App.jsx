import './App.css'
import { useState, useEffect } from 'react'
//4- custom hook
import { useFetch } from './hooks/useFetch'

const url = 'http://localhost:3000/products'

function App() {

  const[products, setProducts] = useState([])

  //4-custom
  const{data: items, httpConfig, loading, error} = useFetch(url)

  const[name, setName] = useState("")
  const[price, setprice] = useState("")

  //1 registrando dados
/*   useEffect(()=>{
    const FetchData = async () => {
      const res = await fetch(url)
      const data = await res.json()
      setProducts(data)
    }
    FetchData()
  }, [])  */
  
  //2 inserindo dados
  const handleSubmit = async(e) => {
    e.preventDefault()

    const product = {
      name: name,
      price: price
    }

    console.log(product)

   /*  const res = await fetch(url,{
      method: "POST",
      headers:{
        "Content-type":"application/json"
      },
      body: JSON.stringify(product)
    });

    // 3- CARREGAMENTO DINAMICO
    const addedProduct = await res.json();

    setProducts((prevProduct) => [...prevProduct, addedProduct]) */

    //5- refatoriando post
    httpConfig(product, "POST")

    setName("");
    setprice("");
  }

  // 8 -desafio 6
  const handleRemove = (id) => {
    httpConfig(id,"DELETE")
  }

   return (
      <div>
        <h1>Lista de Produtos</h1>
        {/* 6- loading */}
        {loading && <p>Carregando dados</p>}
        {error && <p>{error}</p> }
        {!error && (
        <ul>
         {items && items.map((product) => (
          <li key={product.id}>
            {product.name} - R$: {product.price}
            <button onClick={() => handleRemove(product.id)}>Excluir</button>
          </li>
         ))}
        </ul>
        )}
        <div className="add-product">

        <form onSubmit={handleSubmit}>

          <label>
            Nome: <input type="text" value={name} name='name' onChange={(e)=>setName(e.target.value)} />
          </label>

          <label>
            Preço: <input type="text" value={price} name='price' onChange={(e)=>setprice(e.target.value)} />
          </label>
         {/*7- state de loading no post */}
          {loading && <input type='submit' disabled value="Aguarde"/>}
          {!loading && <input type='submit' value="Criar"/>}

          

        </form>
        </div>
      </div>
  )
}

export default App
