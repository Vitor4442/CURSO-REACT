const Challenger = () => {

    const numero1 = 1;
    const numero2 = 2;

    const Somar = (numero1, numero2) => {
        const resultado = numero1 + numero2;
        console.log(resultado);
    }

    return ( 
        <div>
            <p>a: {numero1}</p>
            <p>b: {numero2}</p>
            <button onClick={() => Somar(numero1, numero2)}>
                Clique aqui por favor!</button>
        </div>
    )
}

export default Challenger