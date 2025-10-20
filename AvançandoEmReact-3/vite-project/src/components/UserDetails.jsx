const UserDetails = ({name, idade, profissao}) => {
  return (
    <div>
    <h1>Lista de pessoas</h1>
      <ul>
        <li>Nome: {name}</li>
        <li>idade: {idade}</li>
        <li>profissao: {profissao}</li>
        <li>{idade >= 18 ? (
          <div>
            <p>Pode tirar carta</p>
          </div>
        ) : (
           <div>
            <p>Não pode tirar carta</p>
          </div>
        )}</li>
      </ul>
    </div>
  )
}
export default UserDetails
