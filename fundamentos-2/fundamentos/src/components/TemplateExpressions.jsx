const TemplateExpressions = () => {
    const name = "José";

    const data = {
        age: 31,
        job: "Programmer",
    };

    return(
        <div>
            <h1>Ola {name}, tudo bem ?</h1>
            <p>Voce atua como: {data.job}</p>
            <p>{4 + 4}</p>
        </div>
    )
}

export default TemplateExpressions;