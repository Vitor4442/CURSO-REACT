const Events = () => {

    const HandleMyEvent = (e) => {
        console.log(e);
        console.log("Ativou o evento");
    }

      const renderSomething = (x) => {
            if(x){
               return <h1>Isso pode</h1>
            }
            else{
              return <h2>Isso tambem pode</h2>
            }
        };


    return (
        <div>
            <div>
                <button onClick={HandleMyEvent}>Clique aui</button>
                <button onClick={()=>console.log("Clicou")}>Clique aqui tambem!</button>
            </div>
            {renderSomething(true)}
            {renderSomething(false)}

        </div>
    )
    
}

export default Events;