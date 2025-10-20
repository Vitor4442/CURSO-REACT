import { useState } from 'react'
import './Myform.css'

const Myform = ({user}) => {
    //6-controlled inputs
    //3 - gerencimento de dados
    const [name, setName] = useState(user ? user.name : "")
    const [email, setEmail] = useState(user ? user.email : "")

    const [bio, setBio] = useState(user ? user.bio : "")

    const [role, setRole]= useState(user ? user.role : "")

    const handleName = (e) => {
        setName(e.target.value);
    };

/*    console.log(name)
    console.log(email) */

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log("Enviando o formulario")
        console.log(name, email, bio, role)

        //7-limpar formulario
        setName("");
        setEmail("");
        setBio("");
    }

  return (
    <div>
        {/* 5 - envio de form */}
        {/*1- criacao de form */}
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Nome:</label>
                <input
                 type="text"  
                 name='name' 
                 placeholder='Digite seu nome' 
                 onChange={handleName}
                 value={name}
                 />
                 
            </div>
            <label>
                <span>E-mail</span>
                {/* 4- simplificação de manipulação de state */}
                <input type="email" 
                name='email' 
                placeholder='Digite o seu e-mail'
                onChange={(e) => setEmail(e.target.value) }
                value={email}
                />
            </label>
            {/*8 - textarea*/}
            <label>
                <span>Bio:</span>
                <textarea 
                name="bio" 
                placeholder='Descrição do usuario' 
                onChange={(e) => setBio(e.target.value)} value={bio}></textarea>
            </label>
            {/*9 - select */}
            <label>
                <span>Função no sistema</span>
                <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                    <option value="user">Usuario</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Adminstrandor</option>
                </select>
            </label>
            <input type="submit" value='Enviar' />
        </form>
    </div>
  )
}

export default Myform
